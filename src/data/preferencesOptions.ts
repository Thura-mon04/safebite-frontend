/**
 * Approved option data for Preferences Setup Step 1.
 *
 * - The option lists are fixed by the approved specification: no options may
 *   be added or removed without approval.
 * - Option `id`s are stable identifiers. Never use display labels as keys.
 * - Labels are bilingual: Myanmar primary (`my`) + English secondary (`en`).
 * - This file contains data only — no UI rendering logic.
 */

/** Bilingual display label: Myanmar primary + English secondary. */
export interface BilingualLabel {
  my: string;
  en: string;
}

/** A single selectable predefined option. */
export interface PreferenceOption {
  id: string;
  label: BilingualLabel;
}

/** Inline custom-entry copy for sections that allow an "Other" option. */
export interface CustomEntryConfig {
  label: BilingualLabel;
  placeholder: BilingualLabel;
}

/** Stable identifiers of the four fixed sections (fixed order in the UI). */
export type SectionId = "allergies" | "restrictions" | "otherPreferences" | "healthConditions";

/** One accordion section of the Preferences Setup screen. */
export interface PreferenceSection {
  id: SectionId;
  allowCustomOther: boolean;
  exclusiveOptionId: string | null;
  title: BilingualLabel;
  description: BilingualLabel;
  customEntry?: CustomEntryConfig;
  disclaimer?: BilingualLabel;
  options: PreferenceOption[];
}

export const PREFERENCE_SECTIONS: PreferenceSection[] = [
  {
    id: "allergies",
    allowCustomOther: true,
    exclusiveOptionId: null,
    title: {
      my: "အစားအစာဓာတ်မတည့်မှုများ",
      en: "Food Allergies",
    },
    description: {
      my: "ဓာတ်မတည့်စေနိုင်သော အစားအစာများကို ရွေးချယ်ပါ။",
      en: "Foods you are allergic to.",
    },
    customEntry: {
      label: { my: "အခြားဓာတ်မတည့်မှု", en: "Other allergy" },
      placeholder: {
        my: "ဥပမာ − မစားရသောအစားအစာအမည်",
        en: "e.g., another food you avoid",
      },
    },
    options: [
      { id: "peanuts", label: { my: "မြေပဲ", en: "Peanuts" } },
      { id: "tree-nuts", label: { my: "အခွံမာသီးများ", en: "Tree Nuts" } },
      {
        id: "milk-dairy",
        label: { my: "နို့နှင့်နို့ထွက်ပစ္စည်းများ", en: "Milk / Dairy" },
      },
      { id: "eggs", label: { my: "ကြက်ဥများ", en: "Eggs" } },
      { id: "fish", label: { my: "ငါးများ", en: "Fish" } },
      { id: "shellfish", label: { my: "ရေနေသတ္တဝါများ", en: "Shellfish" } },
      { id: "wheat", label: { my: "ဂျုံမှုန့်", en: "Wheat" } },
      { id: "soy", label: { my: "ပဲကြီး", en: "Soy" } },
      { id: "sesame", label: { my: "နှမ်း", en: "Sesame" } },
      { id: "other", label: { my: "အခြား", en: "Other" } },
    ],
  },
  {
    id: "restrictions",
    allowCustomOther: false,
    exclusiveOptionId: null,
    title: {
      my: "အစားအစာကန့်သတ်ချက်များ",
      en: "Dietary Restrictions",
    },
    description: {
      my: "သင်လိုက်နာသော အစားအစာကန့်သတ်ချက်များ။",
      en: "Diets and restrictions you follow.",
    },
    options: [
      { id: "vegetarian", label: { my: "အသားမစားသူ", en: "Vegetarian" } },
      { id: "vegan", label: { my: "ဗီဂန်စားသူ", en: "Vegan" } },
      { id: "pescatarian", label: { my: "ငါးစားသူ", en: "Pescatarian" } },
      { id: "halal", label: { my: "ဟာလာ", en: "Halal" } },
      { id: "no-pork", label: { my: "ဝက်သားမစား", en: "No Pork" } },
      { id: "no-beef", label: { my: "အမဲသားမစား", en: "No Beef" } },
      { id: "gluten-free", label: { my: "ဂလူတင်ကင်း", en: "Gluten-free" } },
      { id: "dairy-free", label: { my: "နို့ထွက်ပစ္စည်းကင်း", en: "Dairy-free" } },
      { id: "lactose-free", label: { my: "လက်တို့စ်ကင်း", en: "Lactose-free" } },
    ],
  },
  {
    id: "otherPreferences",
    allowCustomOther: false,
    exclusiveOptionId: "no-preference",
    title: {
      my: "အခြားအစားအစာနှစ်သက်မှုများ",
      en: "Other Food Preferences",
    },
    description: {
      my: "သင့်တော်သော အခြားဦးစားပေးမှုများ။",
      en: "Other preferences you like.",
    },
    options: [
      { id: "low-sugar", label: { my: "သကြားနည်း", en: "Low Sugar" } },
      { id: "low-salt", label: { my: "အငန်လျှော့", en: "Low Salt" } },
      { id: "low-fat", label: { my: "အဆီနည်း", en: "Low Fat" } },
      { id: "low-carb", label: { my: "ကာဗိုဟိုဒရိတ်နည်း", en: "Low Carb" } },
      { id: "high-protein", label: { my: "ပရိုတင်းများ", en: "High Protein" } },
      {
        id: "avoid-artificial-colors",
        label: { my: "ဓာတုအရောင်းဆေးများရှောင်ရန်", en: "Avoid Artificial Colors" },
      },
      {
        id: "avoid-preservatives",
        label: { my: "ဓာတုကာကွယ်ဆေးများရှောင်ရန်", en: "Avoid Preservatives" },
      },
      { id: "mild-spicy", label: { my: "အစပ်အနည်းငယ်", en: "Mild / Less Spicy" } },
      { id: "no-preference", label: { my: "ဦးစားမပေးပါ", en: "No Preference" } },
    ],
  },
  {
    id: "healthConditions",
    allowCustomOther: true,
    exclusiveOptionId: null,
    title: {
      my: "ကျန်းမာရေးအခြေအနေများ",
      en: "Health Conditions",
    },
    description: {
      my: "အစားအစာနှင့် သက်ဆိုင်သောကျန်းမာရေးအခြေအနေများ။",
      en: "Health conditions related to food.",
    },
    customEntry: {
      label: { my: "အခြားကျန်းမာရေးအခြေအနေ", en: "Other health condition" },
      placeholder: {
        my: "ဥပမာ − ကျန်းမာရေးအခြေအနေအမည်",
        en: "e.g., another health condition",
      },
    },
    disclaimer: {
      my: "ဤရွေးချယ်မှုများသည် အစားအစာအချက်အလက်များပေးရန် ကူညီပေးပါသည်။ ၎င်းတို့သည် ဆေးဘက်ဆိုင်ရာရှိနိုင်ခြင်း (ရောဂါရှာဖွေခြင်း) မဟုတ်ပါ။ SafeBite သည် အထူးကုဆရာဝင်၏ ဆေးကုသမှုကို အစားမထိုးပါ။",
      en: "These selections help provide dietary information. They do not represent a medical diagnosis. SafeBite does not replace professional medical advice.",
    },
    options: [
      { id: "diabetes", label: { my: "ဆီးချိုရောဂါ", en: "Diabetes" } },
      {
        id: "high-blood-pressure",
        label: { my: "သွေးတိုးရောဂါ", en: "High Blood Pressure" },
      },
      {
        id: "high-cholesterol",
        label: { my: "ကိုလက်စထောင့်မြင့်ခြင်း", en: "High Cholesterol" },
      },
      { id: "kidney-disease", label: { my: "ကျောက်ကပ်ရောဂါ", en: "Kidney Disease" } },
      { id: "gout", label: { my: "ဂေါက်ရောဂါ", en: "Gout" } },
      { id: "celiac-disease", label: { my: "စီလီယက်ရောဂါ", en: "Celiac Disease" } },
      { id: "other", label: { my: "အခြား", en: "Other" } },
    ],
  },
];
