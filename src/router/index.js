import { createRouter, createWebHistory } from 'vue-router'

import DefaultLayout from '@/layouts/DefaultLayout.vue'
import HomeView from '@/views/HomeView.vue'
import ResultadosView from '@/views/Resultados.vue'
import NuestraHistoriaView from '@/views/Nosotros.vue'
import InnovacionView from '@/views/Innovacion.vue'
import HablemosView from '@/views/Contacto.vue'
import HibridosView from '@/views/Hibridos.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      component: DefaultLayout,
      children: [
        {
          path: '',
          name: 'home',
          component: HomeView,
        },
        {
          path: 'nuestra_historia',
          name: 'nuestra_historia',
          component: NuestraHistoriaView,
        },
        {
          path: 'resultados',
          name: 'resultados',
          component: ResultadosView,
        },
        {
          path: 'innovacion',
          name: 'innovacion',
          component: InnovacionView,
        },
        {
          path: 'hablemos',
          name: 'hablemos',
          component: HablemosView,
        },
        {
          path: 'nuestros_hibridos',
          name: 'nuestros_hibridos',
          component: HibridosView,
        },
      ],
    },
  ],
})

export default router