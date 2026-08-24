<script setup lang="ts">
import { useRouter } from "vue-router";
import { useI18n } from "vue-i18n";
import { HomeOutlined, ReloadOutlined } from "@ant-design/icons-vue";

const router = useRouter();
const { t } = useI18n();

function handleReload() {
  window.location.reload();
}
</script>

<template>
  <div class="status-page">
    <a-result
      status="500"
      :title="t('error.500Title')"
      :sub-title="t('error.500Desc')"
    >
      <template #extra>
        <div style="display: flex; gap: 8px; justify-content: center">
          <a-button @click="handleReload">
            <template #icon><ReloadOutlined /></template>
            {{ t('error.tryAgain') }}
          </a-button>
          <a-button type="primary" @click="router.push('/')">
            <template #icon><HomeOutlined /></template>
            {{ t('error.goHome') }}
          </a-button>
        </div>
      </template>
    </a-result>
  </div>
</template>

<style scoped>
.status-page {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 60vh;
}
</style>
