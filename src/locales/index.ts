import { createI18n } from "vue-i18n";
import vi from "./vi.json";
import en from "./en.json";

const savedLocale = localStorage.getItem("app_language") || "vi";

const i18n = createI18n({
  legacy: false,
  locale: savedLocale,
  fallbackLocale: "vi",
  messages: {
    vi,
    en,
  },
});

export function setLanguage(lang: "vi" | "en") {
  (i18n.global.locale as any).value = lang;
  localStorage.setItem("app_language", lang);
}

export default i18n;
