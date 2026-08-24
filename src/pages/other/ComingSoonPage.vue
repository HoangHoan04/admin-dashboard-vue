<script setup lang="ts">
import { useRouter } from "vue-router";
import { useI18n } from "vue-i18n";
import { HomeOutlined, HourglassOutlined } from "@ant-design/icons-vue";

const router = useRouter();
const { t } = useI18n();
</script>

<template>
  <div class="coming-soon-card">
    <HourglassOutlined style="font-size: 48px; color: #3b82f6; margin-bottom: 16px" />
    <h2>{{ t('comingSoon.title') }}</h2>
    <p class="desc">{{ t('comingSoon.desc') }}</p>

    <div style="margin-top: 24px">
      <a-button type="primary" @click="router.push('/')">
        <template #icon><HomeOutlined /></template>
        {{ t('error.goHome') }}
      </a-button>
    </div>
  </div>
</template>

<style scoped>
.coming-soon-card {
  text-align: center;
  padding: 60px 20px;
}

h2 {
  font-size: 24px;
  font-weight: 700;
  color: var(--foreground);
}

.desc {
  color: var(--muted-foreground);
  font-size: 14px;
  margin-top: 8px;
}
</style>
