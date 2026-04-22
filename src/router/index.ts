import { createRouter, createWebHistory } from "vue-router";
import GalleryView from "@/views/GalleryView.vue";
import AdminWorkbenchView from "@/views/AdminWorkbenchView.vue";
import { canAccessAdmin } from "@/router/adminAccess";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: "/", name: "gallery", component: GalleryView },
    { path: "/admin", name: "admin", component: AdminWorkbenchView },
  ],
  scrollBehavior() {
    return { top: 0 };
  },
});

router.beforeEach((to) => {
  if (to.name === "admin" && !canAccessAdmin(to)) {
    return { name: "gallery" };
  }
  return true;
});

export default router;
