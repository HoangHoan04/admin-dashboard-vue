import { isAuthenticated } from "@/utils/auth";
import { createRouter, createWebHistory } from "vue-router";
import AdminLayout from "@/layouts/AdminLayout.vue";
import AuthLayout from "@/layouts/AuthLayout.vue";

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: "/auth",
      component: AuthLayout,
      children: [
        { path: "", redirect: "/auth/login" },
        {
          path: "login",
          name: "login",
          component: () => import("@/pages/auth/LoginPage.vue"),
          meta: { guest: true, title: "Đăng nhập" },
        },
        {
          path: "forgot-password",
          name: "forgot-password",
          component: () => import("@/pages/auth/ForgotPassword.vue"),
          meta: { guest: true, title: "Quên mật khẩu" },
        },
        {
          path: "change-password",
          name: "change-password",
          component: () => import("@/pages/auth/ChangePasswordPage.vue"),
          meta: { title: "Đổi mật khẩu" },
        },
      ],
    },
    {
      path: "/",
      component: AdminLayout,
      meta: { requiresAuth: true },
      children: [
        {
          path: "",
          name: "home",
          component: () => import("@/pages/main/HomePage.vue"),
          meta: { title: "Trang chủ" },
        },
        {
          path: "components",
          redirect: "/components/table",
        },
        {
          path: "components/table",
          name: "table-custom",
          component: () => import("@/pages/main/components/TableCustomPage.vue"),
          meta: { title: "Table Custom" },
        },
        {
          path: "components/filter",
          name: "filter-custom",
          component: () => import("@/pages/main/components/FilterCustomPage.vue"),
          meta: { title: "Filter Custom" },
        },
        {
          path: "404",
          name: "not-found",
          component: () => import("@/pages/other/NotFoundPage.vue"),
          meta: { title: "404 Not Found" },
        },
        {
          path: "500",
          name: "server-error",
          component: () => import("@/pages/other/ServerErrorPage.vue"),
          meta: { title: "500 Server Error" },
        },
        {
          path: "coming-soon",
          name: "coming-soon",
          component: () => import("@/pages/other/ComingSoonPage.vue"),
          meta: { title: "Coming Soon" },
        },
      ],
    },
    { path: "/:pathMatch(.*)*", redirect: "/404" },
  ],
});

router.beforeEach((to) => {
  const loggedIn = isAuthenticated();

  if (to.meta.requiresAuth && !loggedIn) {
    return { path: "/auth/login" };
  }

  if (to.meta.guest && loggedIn && to.path.startsWith("/auth")) {
    return { path: "/" };
  }

  if (to.meta.title) {
    document.title = `${to.meta.title} - Admin Dashboard`;
  }

  return true;
});

export default router;
