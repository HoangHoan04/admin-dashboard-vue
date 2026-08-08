<script setup lang="ts">
import { mockLogin, isAuthenticated } from "@/utils/auth";
import { onMounted, ref } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();

const username = ref("admin");
const password = ref("123");
const passwordVisible = ref(false);
const rememberMe = ref(false);
const loading = ref(false);
const error = ref("");
const contactOpen = ref(false);

onMounted(() => {
  if (isAuthenticated()) {
    router.replace("/");
  }
});

function onLogin() {
  error.value = "";
  if (!username.value.trim() || !password.value.trim()) {
    error.value = "Vui lòng điền đầy đủ thông tin đăng nhập.";
    return;
  }

  loading.value = true;
  // MOCK LOGIN — comment API thật
  // await authApi.login({ username, password })
  window.setTimeout(() => {
    const result = mockLogin(username.value, password.value);
    loading.value = false;
    if (result.ok) {
      router.replace("/");
    } else {
      error.value = result.message;
    }
  }, 300);
}
</script>

<template>
  <div>
    <div class="login-welcome">
      <h1 class="login-title">Sign In</h1>
      <p class="login-subtitle">Please enter your details to sign in</p>
    </div>

    <form class="login-form" @submit.prevent="onLogin">
      <div v-if="error" class="login-alert">
        <span>⚠</span>
        <span>{{ error }}</span>
      </div>

      <div class="login-field">
        <label class="login-label" for="username">Tên đăng nhập</label>
        <input
          id="username"
          v-model="username"
          class="login-input-wrap"
          type="text"
          autocomplete="username"
          placeholder="Nhập tên đăng nhập"
          required
        />
      </div>

      <div class="login-field">
        <label class="login-label" for="password">Mật khẩu</label>
        <div class="password-wrap">
          <input
            id="password"
            v-model="password"
            class="login-input-wrap"
            :type="passwordVisible ? 'text' : 'password'"
            autocomplete="current-password"
            placeholder="Nhập mật khẩu"
            required
          />
          <span class="password-toggle-icon" @click="passwordVisible = !passwordVisible">
            {{ passwordVisible ? "Ẩn" : "Hiện" }}
          </span>
        </div>
      </div>

      <div class="login-options">
        <label
          class="login-remember"
          :class="{ checked: rememberMe }"
          @click.prevent="rememberMe = !rememberMe"
        >
          <span class="login-checkbox">✓</span>
          <span>Ghi nhớ đăng nhập</span>
        </label>
        <RouterLink class="login-forgot" to="/auth/forgot-password">Quên mật khẩu?</RouterLink>
      </div>

      <button type="submit" class="login-btn" :disabled="loading">
        <span>{{ loading ? "Đang đăng nhập..." : "Đăng nhập" }}</span>
      </button>

      <div class="login-footer-text">
        Chưa có tài khoản?
        <button type="button" class="create-account-link" @click="contactOpen = true">
          Tạo tài khoản mới
        </button>
      </div>
    </form>

    <div
      v-if="contactOpen"
      style="
        position: fixed;
        inset: 0;
        background: rgba(15, 23, 42, 0.45);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 50;
        padding: 1rem;
      "
      @click.self="contactOpen = false"
    >
      <div
        style="
          width: 100%;
          max-width: 32rem;
          background: #fff;
          border-radius: 1rem;
          padding: 1.5rem;
        "
      >
        <h3 style="margin: 0 0 0.5rem; font-size: 1.125rem">Yêu cầu cấp tài khoản hệ thống</h3>
        <p style="margin: 0 0 1rem; color: #64748b; font-size: 0.875rem; line-height: 1.6">
          Hệ thống ADMIN DASHBOARD hiện tại chỉ áp dụng cho tài khoản nội bộ được cấp phát. Vui lòng
          liên hệ HR để đăng ký hoặc kích hoạt tài khoản.
        </p>
        <div class="hr-list" style="display: grid; gap: 0.75rem; margin-bottom: 1rem">
          <div style="border: 1px solid #e2e8f0; border-radius: 0.75rem; padding: 1rem">
            <strong>Nguyễn Văn A</strong>
            <div style="color: #3b82f6; font-size: 0.75rem; margin: 0.25rem 0">
              Phòng Hành chính Nhân sự
            </div>
            <div style="font-size: 0.875rem">a.nguyen@smarthr.vn</div>
            <div style="font-size: 0.875rem">(028) 1234 5678</div>
          </div>
          <div style="border: 1px solid #e2e8f0; border-radius: 0.75rem; padding: 1rem">
            <strong>Trần Thị B</strong>
            <div style="color: #3b82f6; font-size: 0.75rem; margin: 0.25rem 0">
              Phòng Hành chính Nhân sự
            </div>
            <div style="font-size: 0.875rem">b.tran@smarthr.vn</div>
            <div style="font-size: 0.875rem">(028) 1234 5678</div>
          </div>
        </div>
        <button type="button" class="login-btn" style="margin-top: 0" @click="contactOpen = false">
          Đã hiểu & Đóng
        </button>
      </div>
    </div>
  </div>
</template>
