<script setup lang="ts">
import { computed } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useDashboardStore } from "@/stores/dashboard";
import { useI18n } from "vue-i18n";
import {
  HomeOutlined,
  AppstoreOutlined,
  TableOutlined,
  FilterOutlined,
  QuestionCircleOutlined,
  WarningOutlined,
  HourglassOutlined,
} from "@ant-design/icons-vue";

const route = useRoute();
const router = useRouter();
const dashboardStore = useDashboardStore();
const { t } = useI18n();

const collapsed = computed(() => dashboardStore.settings.collapseSidebar);

const selectedKeys = computed(() => {
  if (route.path.startsWith("/components/table")) return ["table"];
  if (route.path.startsWith("/components/filter")) return ["filter"];
  if (route.path === "/") return ["home"];
  if (route.path === "/404") return ["404"];
  if (route.path === "/500") return ["500"];
  if (route.path === "/coming-soon") return ["coming-soon"];
  return [route.path];
});

const openKeys = computed(() => {
  if (route.path.startsWith("/components")) return ["components"];
  if (["/404", "/500", "/coming-soon"].includes(route.path)) return ["other"];
  return [];
});

function handleNavigate(path: string) {
  router.push(path);
}
</script>

<template>
  <a-layout-sider
    v-if="dashboardStore.settings.showSidebar"
    :collapsed="collapsed"
    :width="dashboardStore.settings.sidebarWidth"
    :collapsed-width="dashboardStore.settings.sidebarCollapsedWidth"
    :theme="dashboardStore.settings.theme === 'dark' ? 'dark' : 'light'"
    class="app-sidebar"
  >
    <div class="sidebar-logo">
      <div class="logo-icon">A</div>
      <span v-if="!collapsed" class="logo-title">ADMIN DASHBOARD</span>
    </div>

    <a-menu
      mode="inline"
      :selected-keys="selectedKeys"
      :open-keys="collapsed ? [] : openKeys"
      :theme="dashboardStore.settings.theme === 'dark' ? 'dark' : 'light'"
    >
      <a-menu-item key="home" @click="handleNavigate('/')">
        <template #icon><HomeOutlined /></template>
        <span>{{ t('routes.home') }}</span>
      </a-menu-item>

      <a-sub-menu key="components">
        <template #icon><AppstoreOutlined /></template>
        <template #title>{{ t('routes.components') }}</template>
        <a-menu-item key="table" @click="handleNavigate('/components/table')">
          <template #icon><TableOutlined /></template>
          <span>{{ t('routes.table') }}</span>
        </a-menu-item>
        <a-menu-item key="filter" @click="handleNavigate('/components/filter')">
          <template #icon><FilterOutlined /></template>
          <span>{{ t('routes.filter') }}</span>
        </a-menu-item>
      </a-sub-menu>

      <a-sub-menu key="other">
        <template #icon><QuestionCircleOutlined /></template>
        <template #title>{{ t('routes.other') }}</template>
        <a-menu-item key="404" @click="handleNavigate('/404')">
          <template #icon><QuestionCircleOutlined /></template>
          <span>404 Not Found</span>
        </a-menu-item>
        <a-menu-item key="500" @click="handleNavigate('/500')">
          <template #icon><WarningOutlined /></template>
          <span>500 Server Error</span>
        </a-menu-item>
        <a-menu-item key="coming-soon" @click="handleNavigate('/coming-soon')">
          <template #icon><HourglassOutlined /></template>
          <span>Coming Soon</span>
        </a-menu-item>
      </a-sub-menu>
    </a-menu>
  </a-layout-sider>
</template>

<style scoped>
.app-sidebar {
  border-right: 1px solid var(--border);
  min-height: 100vh;
  box-shadow: 2px 0 8px 0 rgba(29, 35, 41, 0.03);
}

.sidebar-logo {
  height: 64px;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 0 18px;
  border-bottom: 1px solid var(--border);
  font-weight: 700;
  font-size: 15px;
  overflow: hidden;
}

.logo-icon {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  background: var(--primary, #3b82f6);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 900;
}

.logo-title {
  white-space: nowrap;
  letter-spacing: 0.5px;
}
</style>
