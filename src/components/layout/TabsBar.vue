<script setup lang="ts">
import { computed } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useTabStore } from "@/stores/tabs";
import { useDashboardStore } from "@/stores/dashboard";
import { useI18n } from "vue-i18n";
import {
  CloseOutlined,
  FullscreenOutlined,
  FullscreenExitOutlined,
} from "@ant-design/icons-vue";

const route = useRoute();
const router = useRouter();
const tabStore = useTabStore();
const dashboardStore = useDashboardStore();
const { t } = useI18n();

const activeTab = computed(() => {
  return route.path;
});

function handleTabClick(path: string) {
  router.push(path);
}

function handleClose(e: MouseEvent, id: string) {
  e.stopPropagation();
  tabStore.removeTab(id, router);
}
</script>

<template>
  <div v-if="dashboardStore.settings.showTabs" class="tabs-bar">
    <div class="tabs-scroll">
      <div
        v-for="tab in tabStore.openTabs"
        :key="tab.id"
        class="tab-item"
        :class="{ active: activeTab === tab.path }"
        @click="handleTabClick(tab.path)"
      >
        <span class="tab-title">
          {{ tab.translationKey ? t(tab.translationKey) : tab.title }}
        </span>
        <button
          v-if="tab.closable !== false"
          type="button"
          class="tab-close-btn"
          @click="handleClose($event, tab.id)"
        >
          <CloseOutlined style="font-size: 10px" />
        </button>
      </div>
    </div>

    <div v-if="dashboardStore.settings.showMaximizeTab" class="tabs-actions">
      <button
        type="button"
        class="tab-action-btn"
        :title="t('tabsBar.maximize')"
        @click="dashboardStore.isMaximized = !dashboardStore.isMaximized"
      >
        <FullscreenExitOutlined v-if="dashboardStore.isMaximized" />
        <FullscreenOutlined v-else />
      </button>
    </div>
  </div>
</template>

<style scoped>
.tabs-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 40px;
  background: var(--background);
  border-bottom: 1px solid var(--border);
  padding: 0 12px;
  gap: 8px;
}

.tabs-scroll {
  display: flex;
  align-items: center;
  gap: 6px;
  overflow-x: auto;
  scrollbar-width: none;
}

.tabs-scroll::-webkit-scrollbar {
  display: none;
}

.tab-item {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  background: var(--muted);
  border: 1px solid var(--border);
  border-radius: 6px;
  font-size: 12px;
  font-weight: 500;
  color: var(--muted-foreground);
  cursor: pointer;
  white-space: nowrap;
  transition: all 0.2s;
}

.tab-item:hover {
  color: var(--foreground);
  border-color: var(--primary, #3b82f6);
}

.tab-item.active {
  background: var(--primary, #3b82f6);
  color: #ffffff;
  border-color: var(--primary, #3b82f6);
}

.tab-close-btn {
  background: transparent;
  border: none;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 2px;
  border-radius: 4px;
  color: inherit;
  opacity: 0.7;
}

.tab-close-btn:hover {
  opacity: 1;
  background: rgba(0, 0, 0, 0.15);
}

.tabs-actions {
  display: flex;
  align-items: center;
}

.tab-action-btn {
  background: transparent;
  border: none;
  cursor: pointer;
  padding: 6px;
  border-radius: 4px;
  color: var(--muted-foreground);
}

.tab-action-btn:hover {
  color: var(--foreground);
  background: var(--muted);
}
</style>
