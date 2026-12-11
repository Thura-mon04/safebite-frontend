import { createElement, type ReactNode } from "react";
import { ImageIcon } from "@/components/icons/ImageIcon";
import { ScanIcon } from "@/components/icons/ScanIcon";
import { LanguageIcon } from "@/components/icons/LanguageIcon";

export const INGREDIENT_EXAMPLES = [
  "Monosodium glutamate",
  "Palm oil",
  "Soy lecithin",
  "Carrageenan",
  "High fructose corn syrup",
  "Sodium benzoate",
  "Gelatin",
];

type Step = {
  label: string;
  title: string;
  body: string;
  icon: ReactNode;
};

export const STEPS: Step[] = [
  {
    label: "အဆင့် ၁",
    title: "Label ပုံ တင်မယ်",
    body: "ထုပ်ပိုးနောက်ဘက်က ပါဝင်ပစ္စည်းစာရင်း ပုံတစ်ပုံ ရွေးပါ။",
    icon: createElement(ImageIcon, { className: "h-5 w-5" }),
  },
  {
    label: "အဆင့် ၂",
    title: "ရလဒ်ကို ကြည့်မယ်",
    body: "ပါဝင်ပစ္စည်းတစ်ခုချင်းကို မူရင်းနာမည်အတိုင်း ခွဲပြပေးပါတယ်။",
    icon: createElement(ScanIcon, { className: "h-5 w-5" }),
  },
  {
    label: "အဆင့် ၃",
    title: "မြန်မာလို နားလည်မယ်",
    body: "ပါဝင်ပစ္စည်းတစ်ခုချင်းကို မြန်မာလို ရှင်းပြပေးပါတယ်။",
    icon: createElement(LanguageIcon, { className: "h-5 w-5" }),
  },
];
