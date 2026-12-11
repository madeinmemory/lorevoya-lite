export type TranslationStatus =
  | "missing"
  | "reviewed"
  | "approved"
  | "outdated";

export interface LanguageTranslation {
  language: string;
  text: string;
  status: TranslationStatus;
}

export interface TranslationEntry {
  id: string;
  key: string;
  sourceText: string;
  character: string;
  context: string;
  translations: LanguageTranslation[];
}
