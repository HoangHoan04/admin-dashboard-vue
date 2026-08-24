<script setup lang="ts">
import { ref } from "vue";
import { useRouter } from "vue-router";
import { message } from "ant-design-vue";
import { ArrowLeftOutlined, SaveOutlined } from "@ant-design/icons-vue";

const router = useRouter();
const oldPassword = ref("");
const newPassword = ref("");
const confirmPassword = ref("");
const loading = ref(false);

function handleSubmit() {
  if (newPassword.value.length < 6) {
    message.error("Mật khẩu mới phải từ 6 ký tự trở lên!");
    return;
  }
  if (newPassword.value !== confirmPassword.value) {
    message.error("Mật khẩu xác nhận không khớp!");
    return;
  }

  loading.value = true;
  setTimeout(() => {
    loading.value = false;
    message.success("Đổi mật khẩu thành công!");
    router.push("/");
  }, 500);
}
</script>

<template>
  <div class="change-pass-card">
    <button type="button" class="back-link" @click="router.push('/')">
      <ArrowLeftOutlined /> Quay về trang chủ
    </button>

    <h2>Đổi mật khẩu tài khoản</h2>
    <p class="desc">Cập nhật mật khẩu để bảo vệ an toàn cho tài khoản của bạn.</p>

    <form class="login-form" @submit.prevent="handleSubmit">
      <div class="login-field">
        <label class="login-label">Mật khẩu hiện tại</label>
        <input
          v-model="oldPassword"
          type="password"
          class="login-input-wrap"
          placeholder="Nhập mật khẩu hiện tại"
          required
        />
      </div>

      <div class="login-field">
        <label class="login-label">Mật khẩu mới</label>
        <input
          v-model="newPassword"
          type="password"
          class="login-input-wrap"
          placeholder="Tối thiểu 6 ký tự"
          required
        />
      </div>

      <div class="login-field">
        <label class="login-label">Xác nhận mật khẩu</label>
        <input
          v-model="confirmPassword"
          type="password"
          class="login-input-wrap"
          placeholder="Nhập lại mật khẩu mới"
          required
        />
      </div>

      <button type="submit" class="login-btn" :disabled="loading">
        <SaveOutlined /> {{ loading ? 'Đang lưu...' : 'Lưu mật khẩu mới' }}
      </button>
    </form>
  </div>
</template>

<style scoped>
.change-pass-card {
  max-width: 480px;
  margin: 40px auto;
  padding: 24px;
  background: var(--background-card);
  border-radius: 12px;
  border: 1px solid var(--border);
}

.back-link {
  background: transparent;
  border: none;
  color: var(--primary, #3b82f6);
  cursor: pointer;
  margin-bottom: 16px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
}

.desc {
  color: var(--muted-foreground);
  font-size: 13px;
  margin-bottom: 20px;
}
</style>
