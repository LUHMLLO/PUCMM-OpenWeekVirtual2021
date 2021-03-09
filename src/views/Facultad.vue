<template>
  <div id="facultad">
    <!----------------------------------------------------------------->
    <div class="w-100 p-relative overflow-hidden">
      <div class="vw:w-1000 vw:h-420 overflow-hidden p-relative">
        <div class="image-background h-100">
          <img src="@/assets/sala_de_facultades_1.jpg" alt="bg" />
          <div class="p-absolute bg-black w-100 h-100 inset opacity-50"></div>
        </div>

        <div class="vw:w-880 p-absolute inset m-auto d-flex justify-center">
          <div class="row w-100 justify-center m-auto color-baby-powder">
            <!----------------------------------------------------------------->
            <div class="vw:w-225 vw:h-100 p-16" v-for="(carrera, index) in lista_de_carreras_por_facultad" :key="index">
              <router-link :to="'/stand/' + carrera.replace(/[, ]+/g, '').toLowerCase()" class="d-flex justify-center w-100 h-100">
                <div class="image-wrapper p-absolute inset">
                  <img src="../assets/stands/modulo.png" alt="modulo" style="transform: scale(1.3)" />
                </div>
                <div class="depth-1 vw:w-100 vw:h-25 m-auto">
                  <div class="image-wrapper h-100">
                    <img :src="require('@/assets/carreras/' + $route.params.name + '/' + carrera.replace(/[, ]+/g, '').toLowerCase() + '.jpg')" alt="carrera" />
                  </div>
                </div>
              </router-link>
            </div>
            <!----------------------------------------------------------------->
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
      Ciencias_de_Ingenieria: [
            "ingenieria civil",
            "ingenieria electrica",
            "ingenieria electronica",
            "ingenieria en ciencias de la computacion",
            "ingenieria industrial y de sistemas",
            "ingenieria mecanica",
            "ingenieria mecatronica",
            "ingenieria telematica",
      ],
      Ciencias_de_la_Salud: [
            "enfermeria",
            "estomatologia",
            "medicina",
            "nutricion y dietetica",
            "terapia fisica",
      ],
      Ciencias_Economicas_y_Administrativas: [
            "administracion hotelera",
            "direccion empresarial",
            "economia",
            "hospitalidad y turismo",
            "gestion financiera y auditoria",
            "marketing",
      ],
      Ciencias_Sociales_Humanidades_y_Arte: [
            "arquitectura",
            "arte y cultura",
            "comunicacion audio visual y artes cinematograficas",
            "comunicacion corporativa",
            "derecho",
            "diseño e interiorismo",
            "educacion",
            "filosofia",
            "psicologia",
            "trabajo social",
      ],
    };
  },
  computed: {
    lista_de_carreras_por_facultad() {
      switch (this.$route.params.name) {
        case "cienciasdeingenieria":
          return this.Ciencias_de_Ingenieria;
        case "cienciasdelasalud":
          return this.Ciencias_de_la_Salud;
        case "cienciaseconomicasyadministrativas":
          return this.Ciencias_Economicas_y_Administrativas;
        case "cienciassocialeshumanidadesyartes":
          return this.Ciencias_Sociales_Humanidades_y_Arte;
        default:
          return "";
      }
    }
  }
};
</script>
