<script setup lang="ts">
import { useDashboardStore } from "@/stores/dashboard";
import AppSidebar from "@/components/layout/AppSidebar.vue";
import AppNavbar from "@/components/layout/AppNavbar.vue";
import TabsBar from "@/components/layout/TabsBar.vue";
import ConfigSetting from "@/components/layout/ConfigSetting.vue";
import AppFooter from "@/components/layout/AppFooter.vue";

const dashboardStore = useDashboardStore();
</script>

<template>
  <a-layout class="admin-layout" :style="{ '--font-family': dashboardStore.settings.fontFamily }">
    <AppSidebar v-if="!dashboardStore.isMaximized" />

    <a-layout class="admin-main">
      <AppNavbar v-if="!dashboardStore.isMaximized" />
      <TabsBar />

      <a-layout-content class="admin-content">
        <div class="content-wrapper">
          <RouterView />
        </div>

        <!-- WATERMARK OVERLAY -->
        <div v-if="dashboardStore.settings.watermark" class="watermark-overlay">
          <span v-for="i in 30" :key="i" class="watermark-tile">
            {{ dashboardStore.settings.watermarkText }}
          </span>
        </div>
      </a-layout-content>

      <AppFooter v-if="!dashboardStore.isMaximized" />
    </a-layout>

    <ConfigSetting />
  </a-layout>
</template>

<style scoped>
.admin-layout {
  min-height: 100vh;
  background-color: var(--background);
}

.admin-main {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: var(--background);
}

.admin-content {
  flex: 1;
  position: relative;
  overflow-y: auto;
  background: var(--background);
}

.content-wrapper {
  padding: 24px;
  position: relative;
  z-index: 1;
}
</style>
