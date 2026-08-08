import { isAuthenticated } from "@/utils/auth";
import { createRouter, createWebHistory } from "vue-router";

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: "/auth",
      component: () => import("@/layouts/AuthLayout.vue"),
      children: [
        { path: "", redirect: "/auth/login" },
        {
          path: "login",
          name: "login",
          component: () => import("@/pages/auth/LoginPage.vue"),
          meta: { guest: true },
        },
        {
          path: "forgot-password",
          name: "forgot-password",
          component: () => import("@/pages/auth/ForgotPassword.vue"),
          meta: { guest: true },
        },
      ],
    },
    {
      path: "/",
      name: "home",
      component: () => import("@/pages/HomePage.vue"),
      meta: { requiresAuth: true },
    },
    { path: "/:pathMatch(.*)*", redirect: "/" },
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

  return true;
});

export default router;
