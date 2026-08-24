<script setup lang="ts">
import { useDashboardStore } from "@/stores/dashboard";

const dashboardStore = useDashboardStore();
</script>

<template>
  <footer v-if="dashboardStore.settings.showFooter" class="app-footer">
    <span>
      Copyright © {{ dashboardStore.settings.copyrightYear }}
      <a :href="dashboardStore.settings.companyWebsite" target="_blank">
        {{ dashboardStore.settings.companyName }}
      </a>
      . All Rights Reserved.
    </span>
  </footer>
</template>

<style scoped>
.app-footer {
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--background-card);
  border-top: 1px solid var(--border);
  font-size: 12px;
  color: var(--muted-foreground);
}

.app-footer a {
  color: var(--primary, #3b82f6);
  margin-left: 4px;
  text-decoration: none;
}

.app-footer a:hover {
  text-decoration: underline;
}
</style>
