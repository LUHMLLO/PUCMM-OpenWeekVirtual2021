<template>
  <div id="facultad">
    <!----------------------------------------------------------------->
    <div class="w-100 p-relative overflow-hidden">
      <div class="vw:w-1000 vw:h-420 overflow-hidden p-relative">
        <div class="image-background h-100">
          <img src="@/assets/sala_de_facultades_1.jpg" alt="bg" />
          <div class="p-absolute bg-black w-100 h-100 inset opacity-50"></div>
        </div>

        <div class="vw:w-900 p-absolute inset m-auto d-flex justify-center">
          <div class="row w-100 justify-center m-auto color-baby-powder">
            <div class="vw:w-225 vw:h-100 p-16" v-for="(carrera, index) in carreras" :key="index">
              <router-link :to="'/stand/' + carrera.name.replace(/[, ]+/g, '').toLowerCase()" class="d-flex justify-center w-100 h-100">
                <div class="image-wrapper p-absolute inset">
                  <img src="../assets/stands/modulo.png" alt="modulo" style="transform: scale(1.3)" />
                </div>
                <div class="depth-1 vw:w-100 vw:h-25 m-auto">
                  <div class="image-wrapper h-100">
                    <img :src="require('@/assets/carreras/' + $route.params.name + '/' + carrera.name.replace(/[, ]+/g, '').toLowerCase() + '.jpg')" alt="carrera" />
                  </div>
                </div>
              </router-link>
            </div>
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
      carreras: [
        {
          name: "Nutricion y Dietetica"
        }
      ],

      carreras2: [
        {
          name: "Nutricion y Dietetica"
        },
        {
          name: "Administracion Hotelera"
        },
        {
          name: "Arquitectura"
        },
        {
          name: "Derecho"
        },
        {
          name: "Hospitalidad y Turismo"
        },
        {
          name: "Comunicacion Corporativa"
        },
        {
          name: "Enfermeria"
        },
        {
          name: "Direccion Empresarial"
        },
        {
          name: "Ingenieria Civil"
        },
        {
          name: "Arte y Cultura"
        },
        {
          name: "Estomatologia"
        },
        {
          name: "Ingenieria Mecatronica"
        }
      ]
    };
  }
};
</script>
