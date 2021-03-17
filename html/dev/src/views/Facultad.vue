<template>
  <div id="facultad">
    <!----------------------------------------------------------------->
    <div class="w-100 p-relative overflow-hidden">
      <div class="vw:w-1000 vw:h-420 overflow-hidden p-relative">
        <div v-if="!selected_stand" class="w-100 h-100">
          <div class="image-background h-100">
            <img :src="require('@/assets/rooms/facultad-1.jpg')" alt="bg" />
            <div class="p-absolute bg-black w-100 h-100 inset opacity-50"></div>
          </div>

          <div class="p-absolute inset m-auto d-flex justify-center" :class="rowWidth">
            <div class="row w-100 justify-center m-auto color-baby-powder">
              <!----------------------------------------------------------------->
              <div class="vw:w-220 vw:h-120" v-for="carrera in lista_de_carreras_por_facultad" :key="carrera.index">
                <div
                  :to="'/stand/' + $route.params.facultad + '/' + carrera.replace(/[, ]+/g, '-').toLowerCase()"
                  class="w-100 h-100 p-absolute inset"
                  @click="setStand(carrera)"
                >
                  <!----------------------------------------------------------------->
                  <div class="image-wrapper p-absolute inset overflow-hidden cursor-pointer">
                    <img :src="require('@/assets/stands/expocibao/modulo.png')" alt="modulo" style="transform: scale(1.9)" />
                  </div>
                  <!----------------------------------------------------------------->

                  <div class="vw:w-200 overflow-hidden vw:h-12 p-absolute top left vw:mt-36 vw:ml-0 d-flex justify-center">
                    <h1 class="m-auto vw:font-xs uppercase color-baby-powder">{{ carrera.replace(/[- ]+/g, " ").toLowerCase() }}</h1>
                  </div>

                  <div
                    class="cursor-pointer depth-1 vw:w-20 vw:h-20 p-absolute bottom left vw:mb-24 vw:ml-70 overflow-hidden border-white-8 border-solid border-w-1 round-3 depth-1"
                  >
                    <div class="image-wrapper h-100">
                      <img
                        :src="
                          require('@/assets/carreras/' + $route.params.facultad + '/' + carrera.replace(/[, ]+/g, '-').toLowerCase() + '/logo.jpg')
                        "
                        alt="carrera"
                      />
                    </div>
                  </div>
                  <!----------------------------------------------------------------->

                  <div
                    class="cursor-pointer depth-1 vw:w-30 vw:h-50 p-absolute bottom left vw:mb-16 vw:ml-27 overflow-hidden border-white-8 border-solid border-w-1 round-3 depth-1"
                  >
                    <div class="image-wrapper h-100">
                      <img
                        :src="
                          require('@/assets/carreras/' + $route.params.facultad + '/' + carrera.replace(/[, ]+/g, '-').toLowerCase() + '/banner.jpg')
                        "
                        alt="carrera"
                      />
                    </div>
                  </div>
                  <!----------------------------------------------------------------->

                  <div
                    class="cursor-pointer depth-1 vw:w-30 vw:h-50 p-absolute bottom right vw:mb-16 vw:mr-6 overflow-hidden border-white-8 border-solid border-w-1 round-3 depth-1"
                  >
                    <div class="image-wrapper h-100">
                      <img :src="require('@/assets/carreras/banner-general.jpg')" alt="carrera" />
                    </div>
                  </div>

                  <!----------------------------------------------------------------->
                </div>
              </div>
              <!----------------------------------------------------------------->
            </div>
          </div>
        </div>

        <Stand v-if="selected_stand" :Stand_Facultad="this.$route.params.facultad" :Stand_Carrera="selected_stand" />

        <div class="vw:w-20 vw:h-20 d-flex justify-center p-absolute top left vw:mt-5 vw:ml-5" v-if="closable && selected_stand">
          <i class="cursor-pointer uil-multiply mt-0 mr-0 mb-0 ml-auto font-xl" @click="selected_stand = false" />
        </div>
      </div>
    </div>
    <!----------------------------------------------------------------->
  </div>
</template>

<script>
export default {
  components: {
    Stand: () => import("@/components/Stand")
  },
  data() {
    return {
      selected_stand: "",
      closable: false,
      Ciencias_de_Ingenieria: [
        "ingenieria ambiental",
        "ingenieria civil",
        "ingenieria electrica",
        "ingenieria en ciencias de la computacion",
        "ingenieria industrial y de sistemas",
        "ingenieria mecanica",
        "ingenieria mecatronica",
        "ingenieria telematica"
      ],
      Ciencias_de_la_Salud: ["estomatologia", "medicina", "nutricion y dietetica", "terapia fisica"],
      Ciencias_económicas_y_Administrativas: [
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
        "psicologia",
        "trabajo social"
      ],
      Servicios_Estudiantiles: [
        "ademi",
        "admisiones",
        "arte y cultura",
        "fondesa",
        "fundapec",
        "Investigaciónes",
        "movilidad estudiantil",
        "orientacion",
        "servicios para la inclusion"
      ],
      Carras_técnicas: ["tep"],
      Investigación: ["investigación"]
    };
  },
  computed: {
    lista_de_carreras_por_facultad() {
      switch (this.$route.params.facultad) {
        case "ciencias-e-ingenierías":
          return this.Ciencias_de_Ingenieria;
        case "ciencias-de-la-salud":
          return this.Ciencias_de_la_Salud;
        case "ciencias-económicas-y-administrativas":
          return this.Ciencias_económicas_y_Administrativas;
        case "ciencias-sociales-humanidades-y-artes":
          return this.Ciencias_Sociales_Humanidades_y_Arte;
        case "servicios-estudiantiles":
          return this.Servicios_Estudiantiles;
        case "carreras-técnicas":
          return this.Carras_técnicas;
        case "investigación":
          return this.Investigación;
        default:
          return "";
      }
    },
    rowWidth() {
      switch (this.$route.params.facultad) {
        case "ciencias-e-ingenierías":
          return "vw:w-700";
        case "ciencias-de-la-salud":
          return "vw:w-600";
        case "ciencias-económicas-y-administrativas":
          return "vw:w-700";
        case "ciencias-sociales-humanidades-y-artes":
          return "vw:w-700";
        case "departamentos-de-servicios":
          return "vw:w-700";
        default:
          return "";
      }
    }
  },
  methods: {
    setStand: function (stand) {
      console.log(stand);
      this.selected_stand = stand.replace(/[, ]+/g, "-").toLowerCase();
    },
    autoExpand: function () {
      if (this.lista_de_carreras_por_facultad[0] == "tep") {
        this.selected_stand = "tep";
        this.closable = false;
      } else if (this.lista_de_carreras_por_facultad[0] == "investigación") {
        this.selected_stand = "investigación";
        this.closable = false;
      } else {
        this.selected_stand = "";
        this.closable = true;
      }
    }
  },

  watch: {
    "$route.params.facultad": function () {
      this.autoExpand();
    }
  },
  beforeRouteEnter(to, from, next) {
    next((vm) => {
      vm.autoExpand();
    });
  }
};
</script>
