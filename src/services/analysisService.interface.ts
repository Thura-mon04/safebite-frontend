import type { PreferencesState } from "../features/preferences/preferencesState";
import type {
  ExtractedIngredient,
  ReviewedIngredient,
  ScanErrorKind,
} from "../features/scan/scanState";

export const NUTRITION_FIELDS = {
  calories: "ကယ်လိုရီ",
  total_fat: "စုစုပေါင်း အဆီ",
  saturated_fat: "ပြည့်ဝဆီ",
  trans_fat: "ထရန်စ်အဆီ",
  cholesterol: "ကိုလက်စထရော",
  sodium: "ဆိုဒီယမ်",
  total_carbohydrates: "စုစုပေါင်း ကာဗိုဟိုက်ဒရိတ်",
  dietary_fiber: "အမျှင်ဓာတ်",
  total_sugars: "စုစုပေါင်း သကြား",
  added_sugars: "ထည့်ထားသော သကြား",
  protein: "ပရိုတင်း",
};

export interface LabelDetails {
  productName: string | null;
  brand: string | null;
  servingSize: string | null;
  servingsPerContainer: string | null;
  countryOfOrigin: string | null;
  expiryDateText: string | null;
  expiryDate: string | null;
  expiryStatus: "expired" | "not_expired" | "unknown";
  expiryAlert: string | null;
  allergens: string[];
  additives: string[];
  nutrition: Partial<Record<keyof typeof NUTRITION_FIELDS, string | null>>;
  healthConcerns: {
    severity: "review" | "allergy-match";
    status: "needs_review" | "unable_to_assess";
    preferenceKey: string | null;
    message: string;
    evidence: string[];
  }[];
  unreadableFields: string[];
  warnings: string[];
}

export interface AnalysisResult {
  coverage: "complete" | "partial";
  label?: LabelDetails;
  originalExtractedText: string;
  extractedIngredients: ExtractedIngredient[];
  reviewedIngredients: ReviewedIngredient[];
}

export interface AnalysisInput {
  image: File;
  preferences?: PreferencesState;
  signal?: AbortSignal;
}

export interface AnalysisService {
  analyzeImage(input: AnalysisInput): Promise<AnalysisResult>;
}

export type AnalysisFailure = Extract<
  ScanErrorKind,
  | "unreadable-label"
  | "network-error"
  | "quota-error"
  | "service-error"
  | "upload-rejected"
  | "preferences-rejected"
>;

export class AnalysisError extends Error {
  constructor(
    public readonly kind: AnalysisFailure,
    public readonly retryable = false,
  ) {
    super(kind);
  }
}
