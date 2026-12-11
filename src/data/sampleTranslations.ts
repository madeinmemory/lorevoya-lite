import type { TranslationEntry } from "../types/translation";

export const sampleTranslations: TranslationEntry[] = [
  {
    id: "1",
    key: "dialogue_001",
    sourceText: "Welcome, traveler.",
    character: "Village Elder",
    context: "Greeting at the village entrance",
    translations: [
      {
        language: "Japanese",
        text: "ようこそ、旅人よ。",
        status: "approved",
      },
      {
        language: "French",
        text: "	Bienvenue, voyageur.",
        status: "reviewed",
      },
      {
        language: "Spanish",
        text: "",
        status: "missing",
      },
    ],
  },
];
