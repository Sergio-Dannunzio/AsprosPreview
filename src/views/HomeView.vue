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

            <p class="mt-4 text-xl">
              {{ slide.description }}
            </p>

            <button
              class="mt-8 rounded-lg bg-indigo-600 px-6 py-3 font-semibold hover:bg-indigo-700 transition"
            >
              Mas informacion
            </button>
          </div>
        </div>
      </SwiperSlide>
    </Swiper>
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
    title: 'Nueva colección',
    description: 'Hasta 30% OFF',
    image:
      maiz,
  },
  {
    id: 2,
    title: 'Invierno 2026',
    description: 'Llegaron nuevos productos',
    image:
      maiz2,
  },
  {
    id: 3,
    title: 'Envíos a todo el país',
    description: 'Comprá desde cualquier lugar',
    image:
      maiz3,
  },
]
</script>