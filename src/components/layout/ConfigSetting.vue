<script setup lang="ts">
import { computed } from "vue";
import { useDashboardStore } from "@/stores/dashboard";
import { useI18n } from "vue-i18n";
import {
  SettingOutlined,
  ReloadOutlined,
  CopyOutlined,
} from "@ant-design/icons-vue";
import { message } from "ant-design-vue";
import { runCircularThemeTransition } from "@/utils/themeTransition";

const dashboardStore = useDashboardStore();
const { t } = useI18n();

function onThemeChange(e: any) {
  const val = e.target.value;
  runCircularThemeTransition(e, () => {
    dashboardStore.updateSettings({ theme: val });
  });
}

const visible = computed({
  get: () => dashboardStore.isConfigOpen,
  set: (val) => (dashboardStore.isConfigOpen = val),
});

const colorPresets = [
  { label: "Blue", value: "#3b82f6" },
  { label: "Red", value: "#ef4444" },
  { label: "Yellow", value: "#f59e0b" },
  { label: "Emerald", value: "#10b981" },
  { label: "Purple", value: "#8b5cf6" },
  { label: "Pink", value: "#ec4899" },
  { label: "Teal", value: "#14b8a6" },
  { label: "Indigo", value: "#6366f1" },
];

function handleCopyConfig() {
  navigator.clipboard.writeText(JSON.stringify(dashboardStore.settings, null, 2));
  message.success(t("configSetting.copied"));
}

function handleReset() {
  dashboardStore.resetSettings();
  message.info(t("configSetting.reset"));
}
</script>

<template>
  <div>
    <!-- Floating Trigger Gear -->
    <button
      type="button"
      class="floating-config-btn"
      :class="dashboardStore.settings.configPosition"
      @click="visible = true"
    >
      <SettingOutlined spin />
    </button>

    <!-- Config Drawer -->
    <a-drawer
      v-model:open="visible"
      :title="t('configSetting.title')"
      :width="360"
      placement="right"
    >
      <div class="config-content">
        <!-- THEME -->
        <div class="config-section">
          <h4>{{ t('configSetting.theme') }}</h4>
          <a-radio-group
            :value="dashboardStore.settings.theme"
            @change="onThemeChange"
          >
            <a-radio-button value="light">{{ t('configSetting.themeLight') }}</a-radio-button>
            <a-radio-button value="dark">{{ t('configSetting.themeDark') }}</a-radio-button>
            <a-radio-button value="system">{{ t('configSetting.themeSystem') }}</a-radio-button>
          </a-radio-group>
        </div>

        <!-- PRIMARY COLOR -->
        <div class="config-section">
          <h4>{{ t('configSetting.primaryColor') }}</h4>
          <div class="color-presets">
            <div
              v-for="color in colorPresets"
              :key="color.value"
              class="color-box"
              :style="{ backgroundColor: color.value }"
              :class="{ active: dashboardStore.settings.primaryColor === color.value }"
              @click="dashboardStore.updateSettings({ primaryColor: color.value })"
            ></div>
          </div>
        </div>

        <!-- WATERMARK -->
        <div class="config-section">
          <div class="switch-row">
            <span>{{ t('configSetting.watermark') }}</span>
            <a-switch
              :checked="dashboardStore.settings.watermark"
              @change="(val: any) => dashboardStore.updateSettings({ watermark: val })"
            />
          </div>
          <div v-if="dashboardStore.settings.watermark" style="margin-top: 8px">
            <a-input
              :value="dashboardStore.settings.watermarkText"
              :placeholder="t('configSetting.placeholderWatermark')"
              @change="(e: any) => dashboardStore.updateSettings({ watermarkText: e.target.value })"
            />
          </div>
        </div>

        <!-- ACCESSIBILITY -->
        <div class="config-section">
          <h4>Trợ năng (Accessibility)</h4>
          <div class="switch-row">
            <span>{{ t('configSetting.grayscale') }}</span>
            <a-switch
              :checked="dashboardStore.settings.grayscale"
              @change="(val: any) => dashboardStore.updateSettings({ grayscale: val })"
            />
          </div>
          <div class="switch-row" style="margin-top: 8px">
            <span>{{ t('configSetting.colorBlind') }}</span>
            <a-switch
              :checked="dashboardStore.settings.colorBlind"
              @change="(val: any) => dashboardStore.updateSettings({ colorBlind: val })"
            />
          </div>
        </div>

        <!-- BORDER RADIUS -->
        <div class="config-section">
          <div class="slider-row">
            <span>{{ t('configSetting.borderRadius') }} ({{ dashboardStore.settings.borderRadius }}px)</span>
            <a-slider
              :min="0"
              :max="20"
              :value="dashboardStore.settings.borderRadius"
              @change="(val: any) => dashboardStore.updateSettings({ borderRadius: val })"
            />
          </div>
        </div>

        <!-- ACTIONS -->
        <div class="config-actions">
          <a-button block @click="handleCopyConfig">
            <template #icon><CopyOutlined /></template>
            {{ t('configSetting.copyConfig') }}
          </a-button>
          <a-button block danger style="margin-top: 8px" @click="handleReset">
            <template #icon><ReloadOutlined /></template>
            {{ t('configSetting.reset') }}
          </a-button>
        </div>
      </div>
    </a-drawer>
  </div>
</template>

<style scoped>
.floating-config-btn {
  position: fixed;
  top: 50%;
  transform: translateY(-50%);
  z-index: 999;
  width: 44px;
  height: 44px;
  border-radius: 8px 0 0 8px;
  background: var(--primary, #3b82f6);
  color: white;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  box-shadow: -2px 0 10px rgba(0, 0, 0, 0.15);
}

.floating-config-btn.left {
  left: 0;
  border-radius: 0 8px 8px 0;
}

.floating-config-btn.right {
  right: 0;
  border-radius: 8px 0 0 8px;
}

.config-content {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.config-section h4 {
  font-size: 13px;
  font-weight: 600;
  margin-bottom: 10px;
}

.color-presets {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.color-box {
  width: 26px;
  height: 26px;
  border-radius: 6px;
  cursor: pointer;
  transition: transform 0.2s;
}

.color-box:hover {
  transform: scale(1.15);
}

.color-box.active {
  outline: 2px solid var(--foreground);
  outline-offset: 2px;
}

.switch-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 13px;
}

.config-actions {
  margin-top: 20px;
}
</style>
