import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import RoomView from '../views/RoomView.vue'
import EndingView from '../views/EndingView.vue'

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

export default router
