<template>
  <div>
    <div class="image-background h-100">
      <img :src="require('@/assets/rooms/facultad-1.jpg')" alt="bg" />
      <div class="p-absolute bg-black w-100 h-100 inset opacity-50"></div>
    </div>

    <div class="p-absolute inset m-auto d-flex justify-center" :class="rowWidth">
      <div class="row w-100 justify-center m-auto color-baby-powder">
        <!----------------------------------------------------------------->
        <div class="vw:w-220 vw:h-120" v-for="carrera in lista_de_carreras_por_facultad" :key="carrera.index">
          <router-link
            :to="'/stand/' + $route.params.facultad + '/' + carrera.replace(/[, ]+/g, '-').toLowerCase()"
            class="w-100 h-100 p-absolute inset"
          >
            <!----------------------------------------------------------------->
            <div class="image-wrapper p-absolute inset overflow-hidden">
              <img :src="require('@/assets/stands/expocibao/modulo.png')" alt="modulo" style="transform: scale(1.9)" />
            </div>
            <!----------------------------------------------------------------->

            <div
              class="depth-1 vw:w-20 vw:h-20 p-absolute bottom left vw:mb-24 vw:ml-70 overflow-hidden border-white-8 border-solid border-w-1 round-3 depth-1"
            >
              <div class="image-wrapper h-100">
                <img
                  :src="require('@/assets/carreras/' + $route.params.facultad + '/' + carrera.replace(/[, ]+/g, '-').toLowerCase() + '/logo.jpg')"
                  alt="carrera"
                />
              </div>
            </div>
            <!----------------------------------------------------------------->

            <div
              class="depth-1 vw:w-30 vw:h-50 p-absolute bottom left vw:mb-16 vw:ml-27 overflow-hidden border-white-8 border-solid border-w-1 round-3 depth-1"
            >
              <div class="image-wrapper h-100">
                <img
                  :src="require('@/assets/carreras/' + $route.params.facultad + '/' + carrera.replace(/[, ]+/g, '-').toLowerCase() + '/banner.jpg')"
                  alt="carrera"
                />
              </div>
            </div>
            <!----------------------------------------------------------------->

            <div
              class="depth-1 vw:w-30 vw:h-50 p-absolute bottom right vw:mb-16 vw:mr-6 overflow-hidden border-white-8 border-solid border-w-1 round-3 depth-1"
            >
              <div class="image-wrapper h-100">
                <img :src="require('@/assets/carreras/banner-general.jpg')" alt="carrera" />
              </div>
            </div>

            <!----------------------------------------------------------------->
          </router-link>
        </div>
        <!----------------------------------------------------------------->
      </div>
    </div>
  </div>
</template>
