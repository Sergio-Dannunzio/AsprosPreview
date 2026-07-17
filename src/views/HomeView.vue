<template>
  <main class="min-h-screen bg-slate-100">
    <Swiper
      :modules="[Navigation, Pagination, Autoplay]"
      :slides-per-view="1"
      :loop="true"
      :navigation="true"
      :pagination="{ clickable: true }"
      :autoplay="{
        delay: 5000,
        disableOnInteraction: false,
      }"
      class="h-[800px]"
    >
      <SwiperSlide
        v-for="slide in slides"
        :key="slide.id"
      >
        <div class="relative h-full">
          <img
            :src="slide.image"
            class="h-full w-full object-cover"
          />

          <div
            class="absolute inset-0 bg-black/40 flex flex-col justify-center items-center text-white"
          >
            <h2 class="text-5xl font-bold">
              {{ slide.title }}
            </h2>

            <ul class="mt-6 text-xl space-y-2 text-center">
                <li
                    v-for="(item, index) in slide.description"
                    :key="index"
                    class="flex items-center justify-center gap-2"
                >
                    <span>✓</span>
                    {{ item }}
                </li>
            </ul>

            <button
              class="mt-8 rounded-lg bg-indigo-600 px-6 py-3 font-semibold hover:bg-indigo-700 transition"
            >
              Mas informacion
            </button>
          </div>
        </div>
      </SwiperSlide>
    </Swiper>
    <!-- FORMULARIO -->
    <section class="py-16 bg-slate-100">

      <div class="max-w-3xl mx-auto px-6">

        <h2 class="text-3xl font-bold text-center text-slate-800">
          Contactanos
        </h2>


        <form class="mt-8 bg-white shadow-lg rounded-xl p-8 space-y-5">

          <div>
            <label class="block text-sm font-medium">
              Nombre
            </label>

            <input
              type="text"
              class="mt-1 w-full rounded-lg border p-3"
              placeholder="Tu nombre"
            />
          </div>


          <div>
            <label class="block text-sm font-medium">
              Email
            </label>

            <input
              type="email"
              class="mt-1 w-full rounded-lg border p-3"
              placeholder="correo@email.com"
            />
          </div>


          <div>
            <label class="block text-sm font-medium">
              Mensaje
            </label>

            <textarea
              rows="5"
              class="mt-1 w-full rounded-lg border p-3"
              placeholder="Escribí tu consulta..."
            ></textarea>
          </div>


          <button
            type="submit"
            class="w-full rounded-lg bg-indigo-600 py-3 text-white font-semibold hover:bg-indigo-700"
          >
            Enviar mensaje
          </button>

        </form>

      </div>

    </section>


    <!-- FOOTER -->
    <footer class="bg-slate-900 text-white py-8">

      <div class="max-w-6xl mx-auto px-6 text-center">

        <p>
          © 2026 Aspros - Todos los derechos reservados
        </p>

      </div>

    </footer>
  </main>
</template>

<script setup>
import { Swiper, SwiperSlide } from 'swiper/vue'

import { Navigation, Pagination, Autoplay } from 'swiper/modules'
import maiz from '@/assets/maiz-Gleba1.jpg'
import maiz2 from '@/assets/hero1.jpg'
import maiz3 from '@/assets/hero2.jpg'

import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

const slides = [
  {
    id: 1,
    title: 'Predator',
    description: [
      "Más de 20 años de experiencia",
      "Atención personalizada",
      "Productos de alta calidad",
      "Cobertura en toda la región"
    ],
    image:
      maiz,
  },
  {
    id: 2,
    title: 'Espartaco',
    description: [
      "Más de 20 años de experiencia",
      "Atención personalizada",
      "Productos de alta calidad",
      "Cobertura en toda la región"
    ],
    image:
      maiz2,
  },
  {
    id: 3,
    title: 'Cromo',
    description: [
      "Más de 20 años de experiencia",
      "Atención personalizada",
      "Productos de alta calidad",
      "Cobertura en toda la región"
    ],
    image:
      maiz3,
  },
]
</script>