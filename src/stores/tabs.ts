import { defineStore } from "pinia";
import { ref } from "vue";

export interface TabItem {
  id: string;
  path: string;
  title: string;
  translationKey?: string;
  closable?: boolean;
}

const STORAGE_KEY = "vue-open-tabs";

export const useTabStore = defineStore("tabs", () => {
  const initialTabs: TabItem[] = [
    { id: "home", path: "/", title: "Trang chủ", translationKey: "routes.home", closable: false },
  ];

  const saved = localStorage.getItem(STORAGE_KEY);
  const openTabs = ref<TabItem[]>(saved ? JSON.parse(saved) : initialTabs);
  const activeTabId = ref<string>("home");

  function saveTabs() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(openTabs.value));
  }

  function addTab(tab: TabItem) {
    const exists = openTabs.value.find((t) => t.path === tab.path || t.id === tab.id);
    if (!exists) {
      openTabs.value.push({ ...tab, closable: tab.closable !== false });
      saveTabs();
    }
    activeTabId.value = tab.id || tab.path;
  }

  function removeTab(id: string, router?: any) {
    const idx = openTabs.value.findIndex((t) => t.id === id);
    if (idx === -1) return;

    const isCurrentActive = activeTabId.value === id;
    openTabs.value.splice(idx, 1);
    saveTabs();

    if (isCurrentActive && openTabs.value.length > 0) {
      const nextTab = openTabs.value[Math.max(0, idx - 1)];
      activeTabId.value = nextTab.id;
      if (router) router.push(nextTab.path);
    }
  }

  function closeOtherTabs(id: string, router?: any) {
    openTabs.value = openTabs.value.filter((t) => t.id === id || t.closable === false);
    saveTabs();
    activeTabId.value = id;
    const current = openTabs.value.find((t) => t.id === id);
    if (current && router) router.push(current.path);
  }

  function closeAllTabs(router?: any) {
    openTabs.value = openTabs.value.filter((t) => t.closable === false);
    saveTabs();
    if (openTabs.value.length > 0) {
      activeTabId.value = openTabs.value[0].id;
      if (router) router.push(openTabs.value[0].path);
    }
  }

  return {
    openTabs,
    activeTabId,
    addTab,
    removeTab,
    closeOtherTabs,
    closeAllTabs,
  };
});
