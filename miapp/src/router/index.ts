import { createRouter, createWebHistory } from 'vue-router';

import CategoriesPage from '@/pages/CategoriesPage.vue';
import ProductsPage from '@/pages/ProductsPage.vue';


export default createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', redirect: '/categories' },
    { path: '/categories', component: CategoriesPage },
    { path: '/products', component: ProductsPage },
  ],
});
