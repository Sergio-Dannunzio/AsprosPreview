<template>
  <main class="min-h-screen bg-slate-100 px-6 py-10">

    <!-- Botones regiones -->
    <section class="mx-auto max-w-5xl">
      <div class="flex flex-wrap justify-center gap-4 mb-10">
        <button
          v-for="region in regions"
          :key="region"
          @click="selectedRegion = region"
          class="px-6 py-3 rounded-lg font-semibold transition"
          :class="
            selectedRegion === region
              ? 'bg-indigo-600 text-white shadow-lg'
              : 'bg-white text-slate-700 hover:bg-indigo-100'
          "
        >
          {{ region }}
        </button>
      </div>


      <!-- Productos -->
      <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

        <article
          v-for="product in currentProducts"
          :key="product.id"
          class="bg-white rounded-xl shadow-md overflow-hidden"
        >

          <img
            :src="product.image"
            class="w-full h-48 object-cover"
          />

          <div class="p-5">
            <h3 class="text-xl font-bold text-slate-800">
              {{ product.name }}
            </h3>

            <p class="text-slate-600 mt-2">
              {{ product.description }}
            </p>

            <button
              class="mt-5 w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition"
            >
              Ver más
            </button>
          </div>

        </article>

      </div>

    </section>

  </main>
</template>


<script setup>
import { computed, ref } from "vue";

import mazorcas from '@/assets/mazorca.jpg'


const regions = [
  "Norte",
  "Pacifico",
  "Occidente",
  "Bajio",
  "Centro"
];


const selectedRegion = ref("Norte");


const products = {
  Norte: [
    {
      id:1,
      name:"Producto Norte 1",
      description:"Descripción del producto",
      image:mazorcas
    },
    {
      id:2,
      name:"Producto Norte 2",
      description:"Descripción del producto",
      image:mazorcas
    },
    {
      id:3,
      name:"Producto Norte 3",
      description:"Descripción del producto",
      image:mazorcas
    }
  ],

  Pacifico: [],
  Occidente: [],
  Bajio: [],
  Centro: []
};


// Generamos productos de prueba para las otras regiones
regions.slice(1).forEach((region,index)=>{
  products[region] = Array.from({length:3},(_,i)=>({
    id:i+1,
    name:`Producto ${region} ${i+1}`,
    description:`Producto perteneciente a la región ${region}`,
    image: mazorcas
  }))
});


const currentProducts = computed(()=>{
  return products[selectedRegion.value];
});

</script>