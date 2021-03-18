<template>
  <div id="exterior">
    <!----------------------------------------------------------------->
    <div class="w-100 p-relative overflow-hidden">
      <div class="vw:w-1000 vw:h-420 overflow-hidden p-relative">
        <div class="image-background h-100">
          <img src="http://openweek2021.wh100.pucmm.edu.do/wp-content/uploads/2021/03/image007.png" alt="bg" v-if="$route.params.city == 'santiago'"/>
          <img src="http://openweek2021.wh100.pucmm.edu.do/wp-content/uploads/2021/03/02-VISTA-EXTERIOR-2.jpg" alt="bg" v-if="$route.params.city == 'santodomingo'"/>
          <div class="p-absolute bg-black w-100 h-100 inset opacity-20"></div>
        </div>

        <div
          v-if="$route.params.city == 'santiago'"
          class="bg-blue-darken-4 color-baby-powder depth-1 p-absolute vw:w-300 vw:h-100 top right left vw:mt-40 d-flex ml-auto mr-auto content-center"
        >
          <div class="image-background">
            <img src="http://openweek2021.wh100.pucmm.edu.do/wp-content/uploads/2021/03/banner-1.png" alt="banner" />
          </div>
        </div>

        <div class="p-absolute vw:w-120 vw:h-220 bottom left vw:ml-100 overflow-hidden">
          <div class="w-100 h-100 p-absolute inset">
            <img src="@/assets/Extras/monolito.png" class="w-100 h-100" />
          </div>
          <div
            class="color-baby-powder depth-1 p-absolute top inset m-auto vw:h-172 vw:w-110 vw:mt-3 d-flex flex-column content-center justify-center items-center"
          >
            <div class="w-100 h-100 p-absolute inset image-overlay-3 image-blur-12 bg-blue-darken-4">
              <img src="http://openweek2021.wh100.pucmm.edu.do/wp-content/uploads/2021/03/banner-1.png" class="w-100 h-100" />
            </div>
            <router-link
              :to="'/auditorio/' + $route.params.city"
              class="vw:h-50 m-0 vw:font-lg vw:w-110 d-flex uppercase text-center content-center justify-center items-center font-bold"
            >
              Auditorio
            </router-link>
          </div>
        </div>

        <div to="/facultad" class="p-absolute vw:w-120 vw:h-250 bottom right vw:mr-100 overflow-hidden">
          <div class="w-100 h-100 p-absolute inset">
            <img src="@/assets/Extras/monolito.png" class="w-100 h-100" />
          </div>
          <div class="color-baby-powder depth-1 p-absolute top inset m-auto vw:h-197 vw:w-110 vw:mt-3 d-flex flex-column justify-center">
            <router-link
              :to="'/facultad/' + facultad.name.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[, ]+/g, '-').toLowerCase()"
              class="vw:h-50 m-0 vw:font-sm vw:w-110 d-flex uppercase text-center content-center justify-center items-center font-bold"
              :class="facultad.color"
              v-for="(facultad, index) in facultades"
              :key="index"
            >
              {{ facultad.name }}
            </router-link>
          </div>
        </div>
      </div>
    </div>
    <!----------------------------------------------------------------->
  </div>
</template>

<script>
export default {
  data() {
    return {
      facultades: [
        {
          name: "Ciencias económicas y Administrativas",
          color: "bg-amber"
        },
        {
          name: "Ciencias Sociales, Humanidades y Artes",
          color: "bg-blue"
        },
        {
          name: "Ciencias e ingenierías",
          color: "bg-blue-darken-4"
        },
        {
          name: "Ciencias de la Salud",
          color: "bg-amber-lighten-2"
        },
        {
          name: "Carreras técnicas",
          color: "bg-red"
        },
        {
          name: "Investigación",
          color: "bg-blue-grey-darken-2"
        },
        {
          name: "Servicios estudiantiles",
          color: "bg-blue"
        }
      ]
    };
  }
};
</script>
