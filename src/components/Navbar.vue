<script setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import logo from '@/assets/ASPROS.jpg'

const isOpen = ref(false)

const closeMenu = () => {
  isOpen.value = false
}

const links = [
  { name: 'Inicio', to: '/' },
  { name: 'Nuestros Híbridos', to: '/nuestros_hibridos' },
  { name: 'Innovación', to: '/innovacion' },
  { name: 'Resultados', to: '/resultados' },
  { name: 'Nuestra Historia', to: '/nuestra_historia' },
  { name: 'Hablemos', to: '/hablemos' },
]
</script>

<template>
  <header class="sticky top-0 z-50 bg-slate-900/90 backdrop-blur-md border-b border-slate-800 shadow-lg">
    <nav class="relative mx-auto flex h-16 max-w-7xl items-center px-6">

      <!-- Logo -->
      <div class="z-10">
        <RouterLink
          to="/"
          class="flex items-center"
        >
          <img
            src="https://asprossemillas.com/wp-content/uploads/2020/07/logo-aspros-sticky-1.svg"
            class="h-10 w-auto object-contain"
            alt="Aspros Semillas"
            />
        </RouterLink>
      </div>

      <!-- Menú Desktop -->
      <ul class="absolute left-1/2 hidden -translate-x-1/2 lg:flex items-center gap-8 text-slate-300">
        <li v-for="link in links" :key="link.to">
          <RouterLink
            :to="link.to"
            class="whitespace-nowrap hover:text-indigo-400 transition"
          >
            {{ link.name }}
          </RouterLink>
        </li>
      </ul>

      <!-- Derecha -->
      <div class="ml-auto z-10">

        <!-- Espacio para futuro Login -->
        <div class="hidden lg:block w-24"></div>

        <!-- Botón hamburguesa -->
        <button
          @click="isOpen = !isOpen"
          class="lg:hidden text-white"
        >
          <!-- Abrir -->
          <svg
            v-if="!isOpen"
            xmlns="http://www.w3.org/2000/svg"
            class="w-7 h-7"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>

          <!-- Cerrar -->
          <svg
            v-else
            xmlns="http://www.w3.org/2000/svg"
            class="w-7 h-7"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M6 6L18 18M18 6L6 18"
            />
          </svg>
        </button>

      </div>

    </nav>

    <!-- Menú Mobile -->
    <transition
      enter-active-class="transition-all duration-200"
      leave-active-class="transition-all duration-200"
      enter-from-class="opacity-0 -translate-y-2"
      leave-to-class="opacity-0 -translate-y-2"
    >
      <div
        v-if="isOpen"
        class="lg:hidden border-t border-slate-800 bg-slate-900"
      >
        <ul class="flex flex-col">

          <li
            v-for="link in links"
            :key="link.to"
          >
            <RouterLink
              :to="link.to"
              @click="closeMenu"
              class="block px-6 py-4 text-slate-300 hover:bg-slate-800 hover:text-indigo-400 transition"
            >
              {{ link.name }}
            </RouterLink>
          </li>

        </ul>
      </div>
    </transition>
  </header>
</template>