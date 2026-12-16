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
        text: "Bienvenue, voyageur.",
        status: "reviewed",
      },
      {
        language: "Spanish",
        text: "",
        status: "missing",
      },
    ],
  },
  {
    id: "2",
    key: "dialogue_002",
    sourceText: "The kindgom awaits.",
    character: "Knight",
    context: "Message from the royal Knight.",
    translations: [],
  },
  {
    id: "3",
    key: "dialogue_003",
    sourceText: "Stay close. Something isn't right.",
    character: "Guard",
    context: "Exploring an abandoned village",
    translations: [],
  },
  {
    id: "4",
    key: "menu_start",
    sourceText: "Start Game",
    character: "",
    context: "Main menu button",
    translations: [],
  },
  {
    id: "5",
    key: "menu_exit",
    sourceText: "Exit Game",
    character: "",
    context: "Main menu button",
    translations: [],
  },
];
