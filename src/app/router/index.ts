import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'client',
      component: () => import('@/modules/client/pages/ClientHomePage.vue'),
    },
    {
      path: '/cafe',
      name: 'cafe',
      component: () => import('@/modules/cafe/pages/CafeHomePage.vue'),
    },
    {
      path: '/admin',
      name: 'admin',
      component: () => import('@/modules/admin/pages/AdminHomePage.vue'),
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('@/shared/pages/NotFoundPage.vue'),
    },
  ],
})

export default router
