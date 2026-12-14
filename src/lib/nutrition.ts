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
