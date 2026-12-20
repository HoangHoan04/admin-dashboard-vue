<script setup lang="ts">
import { ref, computed } from "vue";
import { useRouter } from "vue-router";
import { useDashboardStore } from "@/stores/dashboard";
import { getUser, logout } from "@/utils/auth";
import { useI18n } from "vue-i18n";
import { runCircularThemeTransition } from "@/utils/themeTransition";
import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  SearchOutlined,
  FullscreenOutlined,
  FullscreenExitOutlined,
  SettingOutlined,
  UserOutlined,
  LogoutOutlined,
  LockOutlined,
  GlobalOutlined,
  BulbOutlined,
} from "@ant-design/icons-vue";

const router = useRouter();
const dashboardStore = useDashboardStore();
const { t } = useI18n();

const currentUser = computed(() => getUser() || { name: "Admin", username: "admin" });
const isFullscreen = ref(false);
const searchOpen = ref(false);
const searchQuery = ref("");

function toggleFullscreen() {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen();
    isFullscreen.value = true;
  } else {
    if (document.exitFullscreen) {
      document.exitFullscreen();
      isFullscreen.value = false;
    }
  }
}

function toggleTheme(event: MouseEvent) {
  const current = dashboardStore.settings.theme;
  const next = current === "dark" ? "light" : "dark";
  runCircularThemeTransition(event, () => {
    dashboardStore.updateSettings({ theme: next });
  });
}

function toggleLanguage() {
  const current = dashboardStore.settings.language;
  const next = current === "vi" ? "en" : "vi";
  dashboardStore.updateSettings({ language: next });
}

function handleLogout() {
  logout();
  router.replace("/auth/login");
}
</script>

<template>
  <header class="app-navbar">
    <div class="navbar-left">
      <button
        type="button"
        class="nav-icon-btn"
        :title="t('navbar.toggleSidebar')"
        @click="dashboardStore.toggleSidebar"
      >
        <MenuUnfoldOutlined v-if="dashboardStore.settings.collapseSidebar" />
        <MenuFoldOutlined v-else />
      </button>

      <!-- Global Search Trigger -->
      <button type="button" class="nav-search-btn" @click="searchOpen = true">
        <SearchOutlined />
        <span>{{ t('navbar.quickSearch') }}</span>
        <kbd class="kbd-shortcut">Ctrl K</kbd>
      </button>
    </div>

    <div class="navbar-right">
      <!-- Change Language -->
      <button
        type="button"
        class="nav-icon-btn"
        :title="dashboardStore.settings.language.toUpperCase()"
        @click="toggleLanguage"
      >
        <GlobalOutlined />
        <span class="lang-text">{{ dashboardStore.settings.language.toUpperCase() }}</span>
      </button>

      <!-- Theme Toggle -->
      <button
        type="button"
        class="nav-icon-btn"
        :title="t('navbar.changeTheme')"
        @click="toggleTheme"
      >
        <BulbOutlined />
      </button>

      <!-- Fullscreen -->
      <button
        type="button"
        class="nav-icon-btn"
        title="Fullscreen"
        @click="toggleFullscreen"
      >
        <FullscreenExitOutlined v-if="isFullscreen" />
        <FullscreenOutlined v-else />
      </button>

      <!-- Open Config Setting -->
      <button
        type="button"
        class="nav-icon-btn"
        :title="t('navbar.openSettings')"
        @click="dashboardStore.isConfigOpen = true"
      >
        <SettingOutlined />
      </button>

      <!-- User Dropdown -->
      <a-dropdown :trigger="['click']">
        <div class="user-profile-trigger">
          <a-avatar size="small" style="background-color: var(--primary, #3b82f6)">
            {{ currentUser.name.charAt(0) }}
          </a-avatar>
          <span class="user-name">{{ currentUser.name }}</span>
        </div>
        <template #overlay>
          <a-menu>
            <a-menu-item key="user">
              <UserOutlined />
              <span>{{ currentUser.username }} ({{ currentUser.name }})</span>
            </a-menu-item>
            <a-menu-item key="change-pass" @click="router.push('/auth/change-password')">
              <LockOutlined />
              <span>Đổi mật khẩu</span>
            </a-menu-item>
            <a-menu-divider />
            <a-menu-item key="logout" @click="handleLogout">
              <LogoutOutlined style="color: #ff4d4f" />
              <span style="color: #ff4d4f">{{ t('navbar.logout') }}</span>
            </a-menu-item>
          </a-menu>
        </template>
      </a-dropdown>
    </div>

    <!-- Search Modal -->
    <a-modal
      v-model:open="searchOpen"
      :title="t('search.placeholder')"
      :footer="null"
      :width="540"
    >
      <div style="margin: 12px 0">
        <a-input
          v-model:value="searchQuery"
          :placeholder="t('search.placeholder')"
          size="large"
          allow-clear
        >
          <template #prefix><SearchOutlined /></template>
        </a-input>
      </div>
      <div style="padding: 8px 0; color: #8c8c8c; font-size: 13px">
        <p><strong>{{ t('search.popularPages') }}:</strong></p>
        <div style="display: flex; gap: 8px; margin-top: 8px; flex-wrap: wrap">
          <a-tag color="blue" style="cursor: pointer" @click="router.push('/'); searchOpen = false">
            {{ t('routes.home') }}
          </a-tag>
          <a-tag color="cyan" style="cursor: pointer" @click="router.push('/components/table'); searchOpen = false">
            {{ t('routes.table') }}
          </a-tag>
          <a-tag color="green" style="cursor: pointer" @click="router.push('/components/filter'); searchOpen = false">
            {{ t('routes.filter') }}
          </a-tag>
        </div>
      </div>
    </a-modal>
  </header>
</template>

<style scoped>
.app-navbar {
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 20px;
  background: var(--background-card);
  border-bottom: 1px solid var(--border);
  box-shadow: 0 1px 4px rgba(0, 21, 41, 0.04);
}

.navbar-left,
.navbar-right {
  display: flex;
  align-items: center;
  gap: 12px;
}

.nav-icon-btn {
  background: transparent;
  border: none;
  cursor: pointer;
  padding: 8px;
  border-radius: 6px;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  color: var(--foreground);
  font-size: 16px;
  transition: all 0.2s ease;
}

.nav-icon-btn:hover {
  background: var(--muted);
}

.lang-text {
  font-size: 12px;
  font-weight: 700;
}

.nav-search-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 12px;
  background: var(--muted);
  border: 1px solid var(--border);
  border-radius: 8px;
  font-size: 13px;
  color: var(--muted-foreground);
  cursor: pointer;
  transition: all 0.2s;
}

.nav-search-btn:hover {
  border-color: var(--primary, #3b82f6);
}

.kbd-shortcut {
  font-size: 11px;
  background: var(--background);
  border: 1px solid var(--border);
  border-radius: 4px;
  padding: 1px 5px;
}

.user-profile-trigger {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  padding: 4px 8px;
  border-radius: 8px;
  transition: all 0.2s;
}

.user-profile-trigger:hover {
  background: var(--muted);
}

.user-name {
  font-size: 13px;
  font-weight: 600;
  color: var(--foreground);
}
</style>
