import type { LabelDetails } from "@/services/analysisService.interface";

export interface MacroValue {
  grams: number;
  calories: number;
  percent: number;
}

export interface MacroBreakdown {
  protein: MacroValue;
  carbohydrates: MacroValue;
  fat: MacroValue;
}

const UNIT_TO_GRAMS: Record<string, number> = {
  kg: 1000,
  kilogram: 1000,
  kilograms: 1000,
  g: 1,
  gram: 1,
  grams: 1,
  mg: 0.001,
  milligram: 0.001,
  milligrams: 0.001,
};

/**
 * Parses a declared nutrient quantity in grams. Unknown units or approximate
 * values (for example, "<1g") are left unparsed so no chart is invented.
 */
export const parseGramAmount = (raw: string | null | undefined): number | null => {
  if (!raw) return null;

  const normalized = raw.trim().toLowerCase().replace(/,/g, "");
  const match = normalized.match(
    /^(\d+(?:\.\d+)?)\s*(kg|kilograms?|g|grams?|mg|milligrams?)$/,
  );
  if (!match) return null;

  const amount = Number(match[1]);
  const multiplier = UNIT_TO_GRAMS[match[2]];
  if (!Number.isFinite(amount) || !multiplier) return null;

  return amount * multiplier;
};

/**
 * Builds a macro-energy composition only when all three declared macros are
 * available. The result is a relative composition, not a health rating.
 */
export const getMacroBreakdown = (
  nutrition: LabelDetails["nutrition"],
): MacroBreakdown | null => {
  const proteinGrams = parseGramAmount(nutrition.protein);
  const carbohydrateGrams = parseGramAmount(nutrition.total_carbohydrates);
  const fatGrams = parseGramAmount(nutrition.total_fat);

  if (
    proteinGrams === null ||
    carbohydrateGrams === null ||
    fatGrams === null
  ) {
    return null;
  }

  const proteinCalories = proteinGrams * 4;
  const carbohydrateCalories = carbohydrateGrams * 4;
  const fatCalories = fatGrams * 9;
  const totalCalories =
    proteinCalories + carbohydrateCalories + fatCalories;

  if (totalCalories <= 0) return null;

  const rawShares = [
    proteinCalories,
    carbohydrateCalories,
    fatCalories,
  ].map((calories) => (calories / totalCalories) * 100);
  const percentages = rawShares.map(Math.floor);
  const remaining =
    100 - percentages.reduce((total, percent) => total + percent, 0);
  const byRemainder = rawShares
    .map((share, index) => ({ index, remainder: share - Math.floor(share) }))
    .sort((a, b) => b.remainder - a.remainder);

  for (let index = 0; index < remaining; index += 1) {
    percentages[byRemainder[index % percentages.length].index] += 1;
  }

  return {
    protein: {
      grams: proteinGrams,
      calories: proteinCalories,
      percent: percentages[0],
    },
    carbohydrates: {
      grams: carbohydrateGrams,
      calories: carbohydrateCalories,
      percent: percentages[1],
    },
    fat: {
      grams: fatGrams,
      calories: fatCalories,
      percent: percentages[2],
    },
  };
};

export interface PartialNutrientEnergy {
  calories: number;
  source: "total_carbohydrates" | "sugars_and_fibre" | "total_sugars" | "dietary_fiber";
}

/**
 * FAO/INFOODS factors: carbohydrate and sugar 4 kcal/g, fibre 2 kcal/g.
 * When total carbohydrate is present, do not add sugar or fibre again.
 * https://www.fao.org/4/i3089e/i3089e.pdf (Table 4.1-1)
 * This is a partial contribution, never the food's total calories.
 */
export const getPartialNutrientEnergy = (
  nutrition: LabelDetails["nutrition"],
): PartialNutrientEnergy | null => {
  const carbohydrates = parseGramAmount(nutrition.total_carbohydrates);
  const sugars = parseGramAmount(nutrition.total_sugars);
  const fibre = parseGramAmount(nutrition.dietary_fiber);
  // Contradictory extracted quantities should not generate an estimate.
  if (carbohydrates !== null && sugars !== null && sugars > carbohydrates) return null;
  if (carbohydrates === null && sugars === null && fibre === null) return null;

  const calories = carbohydrates !== null
    ? carbohydrates * 4
    : (sugars ?? 0) * 4 + (fibre ?? 0) * 2;
  if (!Number.isFinite(calories) || calories <= 0) return null;
  return {
    calories: Number(calories.toFixed(2)),
    source: carbohydrates !== null
      ? "total_carbohydrates"
      : sugars !== null && fibre !== null
        ? "sugars_and_fibre"
        : sugars !== null ? "total_sugars" : "dietary_fiber",
  };
};

export const parseDailyCalorieTarget = (raw: string): number | null => {
  const normalized = raw.trim().replace(/[၀-၉]/gu, (digit) =>
    String("၀၁၂၃၄၅၆၇၈၉".indexOf(digit)),
  );
  if (!/^\d+$/u.test(normalized)) return null;
  const value = Number(normalized);
  return Number.isSafeInteger(value) && value > 0 ? value : null;
};

/**
 * The API preserves the original label string, including units and basis.
 * Compare only a single interpretable calorie amount; never pick one of
 * multiple columns. A plain number in the API's calories field denotes food
 * Calories (kcal). The basis is captured only when the label states it —
 * it is never inferred from surrounding context.
 */
export type CalorieBasis = "serving" | "100g" | "100ml" | "package";

interface ParsedCalorie {
  value: number;
  basis: CalorieBasis | null;
}

export const parseCalorieAmount = (
  raw: string | null | undefined,
): ParsedCalorie | null => {
  if (!raw) return null;

  const match = raw
    .trim()
    .match(
      /^(?:calories\s*:?\s*)?((?:\d{1,3}(?:,\d{3})+|\d+)(?:\.\d+)?)\s*(?:kcal|calories?)?(?:\s*(?:per\s+|\/\s*)(serving|100\s*g|100\s*ml|package|container))?$/iu,
    );
  if (!match) return null;
  const value = Number(match[1].replace(/,/g, ""));
  if (!Number.isFinite(value) || value < 0) return null;

  const rawBasis = (match[2] ?? "").toLowerCase().replace(/\s+/g, "");
  const basis: CalorieBasis | null =
    rawBasis === "serving"
      ? "serving"
      : rawBasis === "100g"
        ? "100g"
        : rawBasis === "100ml"
          ? "100ml"
          : rawBasis === "package" || rawBasis === "container"
            ? "package"
            : null;
  return { value, basis };
};

/** Exact positive whole counts only; never truncate decimals, ranges, or estimates. */
export const parseServingsPerContainer = (
  raw: string | null | undefined,
): number | null => {
  const match = raw?.trim().match(/^(\d+)(?:\s+servings?(?:\s+per\s+container)?)?$/iu);
  if (!match) return null;
  const value = Number(match[1]);
  return Number.isSafeInteger(value) && value > 0 ? value : null;
};

export const getCalorieSummary = (
  nutrition: LabelDetails["nutrition"] | undefined,
) => {
  const declared = nutrition?.calories?.trim() || null;
  const parsed = parseCalorieAmount(declared);
  // Preserve the label's missing value. A separate 4/4/9 estimate is only
  // possible when all three numeric macro quantities are present.
  const macros = !declared && nutrition ? getMacroBreakdown(nutrition) : null;
  const macroTotal = macros
    ? macros.protein.calories +
      macros.carbohydrates.calories +
      macros.fat.calories
    : null;
  const estimate =
    macroTotal !== null && Number.isFinite(macroTotal)
      ? Number(macroTotal.toFixed(2))
      : null;
  const partialNutrients = !declared && estimate === null && nutrition
    ? getPartialNutrientEnergy(nutrition)
    : null;
  return { declared, parsed, estimate, partialNutrients };
};

export const exceedsCalorieTarget = (
  kcal: number | null,
  target: number | null,
): boolean =>
  kcal !== null &&
  Number.isFinite(kcal) &&
  target !== null &&
  Number.isSafeInteger(target) &&
  target > 0 &&
  kcal > target;

/** A package total requires an explicit per-serving basis and an exact count. */
export const getPackageCalories = (
  calorie: ParsedCalorie | null,
  servings: number | null,
): number | null => {
  if (
    calorie?.basis !== "serving" ||
    !Number.isFinite(calorie.value) ||
    calorie.value < 0 ||
    servings === null ||
    !Number.isSafeInteger(servings) ||
    servings <= 0
  ) {
    return null;
  }

  const total = calorie.value * servings;
  return Number.isFinite(total) ? Number(total.toFixed(2)) : null;
};

/** Calculate only from a declared calorie amount and a confirmed portion. */
export const getConsumedCalories = (
  calories: number,
  basis: CalorieBasis,
  quantity: number,
): number | null => {
  if (!Number.isFinite(calories) || calories < 0 || !Number.isFinite(quantity) || quantity <= 0) {
    return null;
  }
  const total = calories * (basis === "100g" || basis === "100ml" ? quantity / 100 : quantity);
  return Number.isFinite(total) && Number.isSafeInteger(Math.round(total * 100))
    ? Math.round(total * 100) / 100
    : null;
};
