import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView
  },
  {
    path: '/quienes-somos',
    name: 'about',
    component: () => import('@/views/AboutView.vue')
  },
  {
    path: '/servicios-residenciales',
    name: 'residential-services',
    component: () => import('@/views/ResidentialServicesView.vue')
  },
  {
    path: '/comercial-industrial',
    name: 'commercial-services',
    component: () => import('@/views/CommercialServicesView.vue')
  },
  {
    path: '/tratamiento-covid',
    name: 'covid-treatment',
    component: () => import('@/views/CovidTreatmentView.vue')
  },
  {
    path: '/sistema-de-inspecciones',
    name: 'inspections',
    component: () => import('@/views/InspectionSystemView.vue')
  },
  {
    path: '/plagas',
    name: 'pests',
    component: () => import('@/views/PestsView.vue')
  },
  {
    path: '/contacto',
    name: 'contact',
    component: () => import('@/views/ContactView.vue')
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior() {
    return { top: 0 }
  }
})

export default router