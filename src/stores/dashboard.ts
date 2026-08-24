import { defineStore } from "pinia";
import { ref, watch } from "vue";
import { setLanguage } from "@/locales";

export interface DashboardSettings {
  language: "vi" | "en";
  dynamicTitle: boolean;
  backToTop: boolean;
  watermark: boolean;
  watermarkText: string;
  theme: "light" | "dark" | "system";
  colorBlind: boolean;
  grayscale: boolean;
  borderRadius: number;
  fontFamily: string;
  fontWeight: "light" | "normal" | "medium" | "semibold";
  titleSize: number;
  bodySize: number;
  boldText: boolean;
  italicText: boolean;
  uppercaseText: boolean;
  primaryColor: string;
  navbarColorType: "solid" | "gradient";
  navbarColorLight: string;
  navbarColorDark: string;
  sidebarColorType: "solid" | "gradient";
  sidebarColorLight: string;
  sidebarColorDark: string;
  layoutMode: string;
  sidebarPosition: "left" | "right" | "top";
  configPosition: "left" | "right";
  showSidebar: boolean;
  collapseSidebar: boolean;
  sidebarWidth: number;
  sidebarCollapsedWidth: number;
  accordionMenu: boolean;
  showTabs: boolean;
  persistTabs: boolean;
  dragTabs: boolean;
  showTabIcons: boolean;
  showMaximizeTab: boolean;
  tabStyle: "chrome" | "card" | "icon" | "simple";
  maxTabs: number;
  pageProgress: boolean;
  pageLoader: boolean;
  pageTransition: boolean;
  transitionEffect: string;
  showFooter: boolean;
  fixedFooter: boolean;
  companyName: string;
  companyWebsite: string;
  copyrightYear: string;
  icpNumber: string;
  icpLink: string;
}

const DEFAULT_SETTINGS: DashboardSettings = {
  language: "vi",
  dynamicTitle: true,
  backToTop: true,
  watermark: false,
  watermarkText: "ADMIN DASHBOARD",
  theme: "light",
  colorBlind: false,
  grayscale: false,
  borderRadius: 8,
  fontFamily: "Inter",
  fontWeight: "normal",
  titleSize: 20,
  bodySize: 13,
  boldText: false,
  italicText: false,
  uppercaseText: false,
  primaryColor: "#3b82f6",
  navbarColorType: "solid",
  navbarColorLight: "#ffffff",
  navbarColorDark: "#000000",
  sidebarColorType: "solid",
  sidebarColorLight: "#ffffff",
  sidebarColorDark: "#000000",
  layoutMode: "modern",
  sidebarPosition: "left",
  configPosition: "right",
  showSidebar: true,
  collapseSidebar: false,
  sidebarWidth: 260,
  sidebarCollapsedWidth: 70,
  accordionMenu: true,
  showTabs: true,
  persistTabs: true,
  dragTabs: true,
  showTabIcons: true,
  showMaximizeTab: true,
  tabStyle: "chrome",
  maxTabs: 10,
  pageProgress: true,
  pageLoader: true,
  pageTransition: true,
  transitionEffect: "fade",
  showFooter: true,
  fixedFooter: false,
  companyName: "Công ty Cổ phần Công nghệ Smart Admin",
  companyWebsite: "https://example.com",
  copyrightYear: "2026",
  icpNumber: "HN-12345678",
  icpLink: "https://example.com/license",
};

const STORAGE_KEY = "vue-dashboard-settings";

export const useDashboardStore = defineStore("dashboard", () => {
  const saved = localStorage.getItem(STORAGE_KEY);
  const initial = saved ? { ...DEFAULT_SETTINGS, ...JSON.parse(saved) } : DEFAULT_SETTINGS;

  const settings = ref<DashboardSettings>(initial);
  const isConfigOpen = ref(false);
  const isMaximized = ref(false);

  function applySettingsToDOM() {
    const s = settings.value;
    const root = document.documentElement;

    root.style.setProperty("--primary", s.primaryColor);
    root.style.setProperty("--radius", `${s.borderRadius}px`);
    root.style.setProperty("--font-family", s.fontFamily);
    root.style.setProperty("--sidebar-width", `${s.sidebarWidth}px`);
    root.style.setProperty("--sidebar-collapsed-width", `${s.sidebarCollapsedWidth}px`);

    if (s.theme === "dark" || (s.theme === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches)) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }

    if (s.grayscale) root.classList.add("grayscale-mode");
    else root.classList.remove("grayscale-mode");

    if (s.colorBlind) root.classList.add("color-blind-mode");
    else root.classList.remove("color-blind-mode");
  }

  function updateSettings(patch: Partial<DashboardSettings>) {
    settings.value = { ...settings.value, ...patch };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings.value));
    if (patch.language) {
      setLanguage(patch.language);
    }
    applySettingsToDOM();
  }

  function resetSettings() {
    settings.value = { ...DEFAULT_SETTINGS };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings.value));
    setLanguage(DEFAULT_SETTINGS.language);
    applySettingsToDOM();
  }

  function toggleSidebar() {
    updateSettings({ collapseSidebar: !settings.value.collapseSidebar });
  }

  watch(settings, () => {
    applySettingsToDOM();
  }, { deep: true, immediate: true });

  return {
    settings,
    isConfigOpen,
    isMaximized,
    updateSettings,
    resetSettings,
    toggleSidebar,
    applySettingsToDOM,
  };
});
