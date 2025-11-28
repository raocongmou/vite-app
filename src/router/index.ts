import { createRouter, createWebHashHistory, RouteRecordRaw } from 'vue-router'
// import type { } from "vue-router"
export const routes: RouteRecordRaw[] = [
  {
    path: '/',
    component: () => import('../views/login/index.vue'),
  },
  {
    path: '/about',
    component: () => import('../views/about/index.vue'),
  },
]

const router = createRouter({
  history: createWebHashHistory(),
  routes: routes,
})

export default router
