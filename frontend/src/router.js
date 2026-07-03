import { createRouter, createWebHistory } from 'vue-router'
import Register from './components/Register.vue'
import Login from './components/Login.vue'
import AppLayout from './components/AppLayout.vue'
import Dashboard from './components/Dashboard.vue'
import VehiculeList from './components/VehiculeList.vue'
import VehiculeForm from './components/VehiculeForm.vue'

const routes = [
  { path: '/', redirect: '/login' },
  { path: '/login', component: Login },
  { path: '/register', component: Register },
  {
    path: '/',
    component: AppLayout,
    meta: { requiresAuth: true },
    children: [
      { path: 'dashboard', component: Dashboard },
      { path: 'vehicules', component: VehiculeList },
      { path: 'vehicules/ajouter', component: VehiculeForm },
      { path: 'vehicules/modifier/:id', component: VehiculeForm },
    ],
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

router.beforeEach((to, from, next) => {
  const isLoggedIn = !!localStorage.getItem('token')
  if (to.meta.requiresAuth && !isLoggedIn) {
    next('/login')
  } else {
    next()
  }
})

export default router