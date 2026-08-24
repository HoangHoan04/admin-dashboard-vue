<script setup lang="ts">
import { getUser } from "@/utils/auth";
import { SmileOutlined } from "@ant-design/icons-vue";

const user = getUser() || { name: "Admin", username: "admin" };
</script>

<template>
  <div class="home-page">
    <div class="welcome-header">
      <h2>Xin chào, {{ user.name }}! <SmileOutlined style="color: #f59e0b" /></h2>
      <p class="subtitle">Chào mừng bạn quay trở lại với hệ thống quản trị ADMIN DASHBOARD.</p>
    </div>

    <a-row :gutter="[16, 16]" style="margin-top: 20px">
      <a-col :xs="24" :sm="12" :md="6">
        <a-card hoverable class="stat-card">
          <a-statistic title="Tổng người dùng" :value="1128" style="color: #3b82f6" />
        </a-card>
      </a-col>
      <a-col :xs="24" :sm="12" :md="6">
        <a-card hoverable class="stat-card">
          <a-statistic title="Doanh thu tháng" :value="92800000" suffix="₫" />
        </a-card>
      </a-col>
      <a-col :xs="24" :sm="12" :md="6">
        <a-card hoverable class="stat-card">
          <a-statistic title="Đơn hàng mới" :value="432" />
        </a-card>
      </a-col>
      <a-col :xs="24" :sm="12" :md="6">
        <a-card hoverable class="stat-card">
          <a-statistic title="Tỷ lệ hoàn thành" :value="98.5" suffix="%" />
        </a-card>
      </a-col>
    </a-row>

    <a-card title="Giới thiệu hệ thống" style="margin-top: 20px; border-radius: 12px">
      <p>Hệ thống được phát triển với <strong>Vue 3 (Composition API)</strong>, <strong>Pinia</strong>, và <strong>Ant Design Vue</strong> đảm bảo chuẩn cấu trúc và hiệu năng tối ưu.</p>
    </a-card>
  </div>
</template>

<style scoped>
.home-page {
  display: flex;
  flex-direction: column;
}

.welcome-header h2 {
  font-size: 24px;
  font-weight: 700;
  color: var(--foreground);
}

.subtitle {
  color: var(--muted-foreground);
  font-size: 14px;
  margin-top: 4px;
}

.stat-card {
  border-radius: 12px;
}
</style>
