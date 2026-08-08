<script setup lang="ts">
</script>

<template>
  <div class="auth-layout">
    <div class="auth-bg">
      <div class="auth-blob auth-blob--1" />
      <div class="auth-blob auth-blob--2" />
      <div class="auth-blob auth-blob--3" />
      <div class="auth-blob auth-blob--4" />
      <div class="auth-grid" />

      <div class="auth-glass-card">
        <h2 class="glass-title">Empowering people through seamless HR management.</h2>
        <div class="glass-graphic-container">
          <div class="graphic-shape shape-sphere" />
          <div class="graphic-shape shape-donut" />
          <div class="graphic-shape shape-pill" />
        </div>
        <p class="glass-desc">
          Efficiently manage your workforce, streamline operations effortlessly.
        </p>
      </div>
    </div>

    <div class="auth-content">
      <div class="auth-header">
        <div class="auth-logo">A</div>
        <span class="auth-brand">ADMIN-DASHBOARD</span>
      </div>

      <div class="auth-card">
        <RouterView />
      </div>

      <p class="auth-copy">&copy; 2026 ADMIN-DASHBOARD. All rights reserved.</p>
    </div>
  </div>
</template>
