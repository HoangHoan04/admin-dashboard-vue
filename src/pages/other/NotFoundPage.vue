<script setup lang="ts">
import { useRouter } from "vue-router";
import { useI18n } from "vue-i18n";
import { HomeOutlined } from "@ant-design/icons-vue";

const router = useRouter();
const { t } = useI18n();
</script>

<template>
  <div class="status-page">
    <a-result
      status="404"
      :title="t('error.404Title')"
      :sub-title="t('error.404Desc')"
    >
      <template #extra>
        <a-button type="primary" @click="router.push('/')">
          <template #icon><HomeOutlined /></template>
          {{ t('error.goHome') }}
        </a-button>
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
