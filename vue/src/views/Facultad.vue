<template>
  <div id="facultad">
    <!----------------------------------------------------------------->
    <div class="w-100 p-relative overflow-hidden">
      <div class="vw:w-1000 vw:h-420 overflow-hidden p-relative">
        <div class="image-background h-100">
          <img src="@/assets/rooms/facultad-1.jpg" alt="bg" />
          <div class="p-absolute bg-black w-100 h-100 inset opacity-50"></div>
        </div>

        <div class="p-absolute inset m-auto d-flex justify-center" :class="rowWidth">
          <div class="row w-100 justify-center m-auto color-baby-powder">
            <!----------------------------------------------------------------->
            <div class="vw:w-250 vw:h-150" v-for="carrera in lista_de_carreras_por_facultad" :key="carrera.index">
              <router-link
                :to="'/stand/' + $route.params.facultad + '/' + carrera.replace(/[, ]+/g, '-').toLowerCase()"
                class="d-flex justify-center w-100 h-100"
              >
                <div class="image-wrapper p-absolute inset">
                  <img src="@/assets/stands/expocibao/modulo.png" alt="modulo" style="transform: scale(1.9)" />
                </div>
                <div class="depth-1 vw:w-90 vw:h-90 m-auto">
                  <div class="image-wrapper h-100">
                    <img
                      :src="require('@/assets/carreras/' + $route.params.facultad + '/' + carrera.replace(/[, ]+/g, '-').toLowerCase() + '/logo.png')"
                      alt="carrera"
                    />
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
        "ciencias naturales y exactas",
        "ecologia y gestion ambiental", ///hay que cambiarlo
        "ingenieria civil",
        "ingenieria electrica",
        "ingenieria en ciencias de la computacion",
        "ingenieria industrial y de sistemas",
        "ingenieria mecanica",
        "ingenieria mecatronica",
        "ingenieria telematica"
      ],
      Ciencias_de_la_Salud: ["estomatologia", "medicina", "nutricion y dietetica", "terapia fisica"],
      Ciencias_Economicas_y_Administrativas: [
        "administracion hotelera",
        "direccion empresarial",
        "economia",
        "gestion financiera y auditoria",
        "hospitalidad y turismo",
        "marketing"
      ],
      Ciencias_Sociales_Humanidades_y_Arte: [
        "arquitectura",
        "comunicacion audio visual y artes cinematograficas",
        "comunicacion corporativa",
        "derecho",
        "diseño e interiorismo",
        "educacion",
        "lengua y literatura aplicada a la educacion",
        "psicologia",
        "trabajo social y ciencias sociales"
      ],
      Departamentos_de_Servicios: [
        "ademi",
        "admisiones",
        "arte y cultura",
        "fondesa",
        "fundapec",
        "investigaciones",
        "movilidad estudiantil",
        "orientacion",
        "servicios para la inclusion"
      ],
      Carras_tecnicas: ["tep"]
    };
  },
  computed: {
    lista_de_carreras_por_facultad() {
      switch (this.$route.params.facultad) {
        case "ciencias-e-ingenierias":
          return this.Ciencias_de_Ingenieria;
        case "ciencias-de-la-salud":
          return this.Ciencias_de_la_Salud;
        case "ciencias-economicas-y-administrativas":
          return this.Ciencias_Economicas_y_Administrativas;
        case "ciencias-sociales-humanidades-y-artes":
          return this.Ciencias_Sociales_Humanidades_y_Arte;
        case "departamentos-de-servicios":
          return this.Departamentos_de_Servicios;
        default:
          return "";
      }
    },
    rowWidth() {
      switch (this.$route.params.facultad) {
        case "ciencias-e-ingenierias":
          return "vw:w-880";
        case "ciencias-de-la-salud":
          return "vw:w-600";
        case "ciencias-economicas-y-administrativas":
          return "vw:w-880";
        case "ciencias-sociales-humanidades-y-artes":
          return "vw:w-880";
        case "departamentos-de-servicios":
          return "vw:w-880";
        default:
          return "";
      }
    }
  }
};
</script>
