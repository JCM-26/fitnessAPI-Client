import { createRouter, createWebHistory } from 'vue-router'
import { authActions } from '../store/auth'
import LoginView from '../views/LoginView.vue'
import RegisterView from '../views/RegisterView.vue'
import WorkoutsView from '../views/WorkoutsView.vue'

const routes = [
  { path: '/', redirect: '/workouts' },
  { path: '/login', name: 'login', component: LoginView, meta: { guestOnly: true } },
  { path: '/register', name: 'register', component: RegisterView, meta: { guestOnly: true } },
  {
    path: '/workouts',
    name: 'workouts',
    component: WorkoutsView,
    meta: { requiresAuth: true },
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

router.beforeEach((to) => {
  const loggedIn = authActions.isAuthenticated()

  if (to.meta.requiresAuth && !loggedIn) {
    return { name: 'login', query: { redirect: to.fullPath } }
  }

  if (to.meta.guestOnly && loggedIn) {
    return { name: 'workouts' }
  }

  return true
})

export default router
