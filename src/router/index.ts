import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import FrontendView from '../views/FrontendView.vue'
import DesignView from '../views/DesignView.vue'
import DefaultView from '../views/DefaultView.vue'


const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView
    },
    {
      path: '/navs/default',
      name: 'default',
      // component: DefaultView,
      component: () => import('../views/DefaultView.vue')

    },
    {
      path: '/navs/frontend',
      name: 'frontend',
      // component: FrontendView,
      component: () => import('../views/FrontendView.vue')
    },
    {
      path: '/navs/design',
      name: 'design',
      // component: DesignView,
      component: () => import('../views/DesignView.vue')
    },
    {
      path: '/about',
      name: 'about',
      // route level code-splitting
      // this generates a separate chunk (About.[hash].js) for this route
      // which is lazy-loaded when the route is visited.
      component: () => import('../views/AboutView.vue')
    }
  ]
})

export default router
