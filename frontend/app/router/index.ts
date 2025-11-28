import { createRouter, createWebHistory } from 'vue-router';
import type { RouteRecordRaw } from 'vue-router';


const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'index',
    component: () => import('../pages/index.vue'),
    meta: { title: '首頁' }
  },
  {
    path: '/formBuilder',
    name: 'form-builder',
    component: () => import('../pages/form/form-builder.vue'),
    meta: {title:'表單構建器'}
  },
  {
    path: '/form/:id',
    name: 'form-view',
    component: () => import('../pages/form/form-view.vue'),
    meta: { title: '填寫表單' }
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;