<script setup lang="ts">
import { ref } from "vue";
import { useRouter } from "vue-router";
import { message } from "ant-design-vue";
import { ArrowLeftOutlined } from "@ant-design/icons-vue";

const router = useRouter();
const step = ref(1);
const email = ref("");
const otp = ref(["", "", "", "", "", ""]);
const newPassword = ref("");
const confirmPassword = ref("");
const loading = ref(false);

function handleSendOtp() {
  if (!email.value) {
    message.error("Vui lòng nhập địa chỉ email!");
    return;
  }
  loading.value = true;
  setTimeout(() => {
    loading.value = false;
    step.value = 2;
    message.success("Mã OTP đã được gửi đến email của bạn!");
  }, 400);
}

function handleVerifyOtp() {
  loading.value = true;
  setTimeout(() => {
    loading.value = false;
    step.value = 3;
    message.success("Xác thực OTP thành công!");
  }, 400);
}

function handleResetPassword() {
  if (newPassword.value !== confirmPassword.value) {
    message.error("Mật khẩu xác nhận không khớp!");
    return;
  }
  loading.value = true;
  setTimeout(() => {
    loading.value = false;
    message.success("Đặt lại mật khẩu thành công! Hãy đăng nhập lại.");
    router.replace("/auth/login");
  }, 500);
}
</script>

<template>
  <div class="fp-container">
    <div class="fp-header">
      <button type="button" class="back-btn" @click="router.push('/auth/login')">
        <ArrowLeftOutlined />
      </button>
      <h2>Quên mật khẩu</h2>
    </div>

    <p class="fp-desc">
      {{ step === 1 ? 'Nhập email để nhận mã xác minh OTP.' : step === 2 ? 'Nhập mã OTP 6 chữ số.' : 'Tạo mật khẩu mới cho tài khoản.' }}
    </p>

    <!-- STEP 1: EMAIL -->
    <form v-if="step === 1" class="login-form" @submit.prevent="handleSendOtp">
      <div class="login-field">
        <label class="login-label">Địa chỉ Email</label>
        <input
          v-model="email"
          type="email"
          class="login-input-wrap"
          placeholder="admin@example.com"
          required
        />
      </div>
      <button type="submit" class="login-btn" :disabled="loading">
        {{ loading ? 'Đang gửi...' : 'Gửi mã xác thực' }}
      </button>
    </form>

    <!-- STEP 2: OTP -->
    <form v-if="step === 2" class="login-form" @submit.prevent="handleVerifyOtp">
      <div class="login-field">
        <label class="login-label">Mã OTP (Mock: 123456)</label>
        <div style="display: flex; gap: 8px; justify-content: center; margin: 12px 0">
          <input
            v-for="i in 6"
            :key="i"
            v-model="otp[i - 1]"
            maxlength="1"
            class="otp-box"
            type="text"
            required
          />
        </div>
      </div>
      <button type="submit" class="login-btn" :disabled="loading">
        {{ loading ? 'Đang xác thực...' : 'Xác nhận OTP' }}
      </button>
    </form>

    <!-- STEP 3: NEW PASS -->
    <form v-if="step === 3" class="login-form" @submit.prevent="handleResetPassword">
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
          placeholder="Nhập lại mật khẩu"
          required
        />
      </div>
      <button type="submit" class="login-btn" :disabled="loading">
        {{ loading ? 'Đang lưu...' : 'Đặt lại mật khẩu' }}
      </button>
    </form>
  </div>
</template>

<style scoped>
.fp-container {
  width: 100%;
}

.fp-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 8px;
}

.fp-header h2 {
  font-size: 24px;
  font-weight: 700;
}

.back-btn {
  background: transparent;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  padding: 6px 10px;
  cursor: pointer;
}

.fp-desc {
  color: #64748b;
  font-size: 14px;
  margin-bottom: 20px;
}

.otp-box {
  width: 42px;
  height: 48px;
  text-align: center;
  font-size: 18px;
  font-weight: 700;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
}
</style>
