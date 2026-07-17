<template>
  <div class="min-h-screen bg-gray-50">

    <!-- HERO TESTIMONIOS -->
    <section class="relative bg-slate-900 text-white py-12">
      <div class="max-w-7xl mx-auto px-6">

        <div class="text-center mb-8">
          <h1 class="text-4xl font-bold">
            Testimonios de nuestros clientes
          </h1>

          <p class="mt-3 text-slate-300">
            Conoce las experiencias de nuestros usuarios
          </p>
        </div>


        <!-- VIDEO -->
        <div class="max-w-4xl mx-auto rounded-xl overflow-hidden shadow-2xl">
          <video
            :key="selectedVideo"
            class="w-full h-[450px] object-cover"
            controls
            autoplay
            muted
          >
            <source :src="selectedVideo" type="video/mp4" />
            Tu navegador no soporta videos.
          </video>
        </div>


        <!-- BOTONES -->
        <div class="flex flex-wrap justify-center gap-4 mt-8">

          <button
            v-for="item in testimonios"
            :key="item.name"
            @click="changeVideo(item)"
            class="px-6 py-3 rounded-lg font-semibold transition"
            :class="
              selectedRegion === item.name
              ? 'bg-indigo-500 text-white'
              : 'bg-white text-slate-900 hover:bg-indigo-100'
            "
          >
            {{ item.name }}
          </button>

        </div>

      </div>
    </section>



    <!-- FORMULARIO -->
    <section class="py-12">

      <div class="max-w-3xl mx-auto bg-white shadow-lg rounded-xl p-8">

        <h2 class="text-2xl font-bold mb-6 text-slate-800">
          Solicita más información
        </h2>


        <form class="space-y-5">

          <div>
            <label class="block mb-2 font-medium">
              Nombre
            </label>

            <input
              type="text"
              class="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-indigo-500"
              placeholder="Ingrese su nombre"
            />
          </div>


          <div>
            <label class="block mb-2 font-medium">
              Email
            </label>

            <input
              type="email"
              class="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-indigo-500"
              placeholder="correo@email.com"
            />
          </div>


          <div>
            <label class="block mb-2 font-medium">
              Teléfono
            </label>

            <input
              type="tel"
              class="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-indigo-500"
              placeholder="+54 000 000000"
            />
          </div>


          <div>
            <label class="block mb-2 font-medium">
              Mensaje
            </label>

            <textarea
              rows="4"
              class="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-indigo-500"
              placeholder="Escriba su consulta..."
            ></textarea>
          </div>


          <button
            type="submit"
            class="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition"
          >
            Enviar solicitud
          </button>

        </form>

      </div>

    </section>

  </div>
</template>


<script setup>

import { ref } from "vue";


const testimonios = [
  {
    name: "Testimonio Norte",
    video: "/videos/norte.mp4"
  },
  {
    name: "Testimonios Pacifico",
    video: "/videos/pacifico.mp4"
  },
  {
    name: "Testimonios Occidente",
    video: "/videos/occidente.mp4"
  },
  {
    name: "Testimonios Bajio",
    video: "/videos/bajio.mp4"
  },
  {
    name: "Testimonios Centro",
    video: "/videos/centro.mp4"
  }
];


const selectedRegion = ref("Testimonio Norte");

const selectedVideo = ref(
  testimonios[0].video
);


function changeVideo(item){

  selectedRegion.value = item.name;
  selectedVideo.value = item.video;

}

</script>