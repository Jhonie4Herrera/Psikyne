import { createRouter, createWebHistory } from 'vue-router'
import Login from '../pages/Login.vue'
import Register from '../pages/Register.vue'
import Dashboard from '../pages/Dashboard.vue'
import AdminPanel from '../pages/AdminPanel.vue'
import ProfessionalPanel from '../pages/ProfessionalPanel.vue'
import PatientPanel from '../pages/PatientPanel.vue'

const routes = [
  { path: '/', component: Login },
  { path: '/register', component: Register },
  { path: '/dashboard', component: Dashboard },
  { path: '/admin', component: AdminPanel },
  { path: '/pro', component: ProfessionalPanel },
  { path: '/patient', component: PatientPanel }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
