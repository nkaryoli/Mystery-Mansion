import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import RoomView from '../views/RoomView.vue'
import EndingView from '../views/EndingView.vue'
import { isAppNavigationInProgress } from './navigation'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/room',
      name: 'RoomView',
      component: RoomView,
    },
    {
      path: '/ending',
      name: 'EndingView',
      component: EndingView,
    },
  ],
})

router.beforeEach((to, from) => {
  if (from.matched.length > 0 && !isAppNavigationInProgress()) {
    return false
  }
})

export default router
