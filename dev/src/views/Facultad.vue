<template>
  <div id="facultad">
    <!----------------------------------------------------------------->
    <div class="w-100 p-relative overflow-hidden">
      <div class="vw:w-1000 vw:h-420 overflow-hidden p-relative">
        <div v-if="!selected_stand" class="w-100 h-100">
          <div class="image-background h-100">
            <keep-alive>
              <img :src="require('@/assets/Salas/Exhibicion/ex1.jpg')" alt="bg" />
            </keep-alive>
            <div class="p-absolute bg-black w-100 h-100 inset opacity-50"></div>
          </div>

          <div class="vw:w-1000 vw:h-16 p-absolute top left text-center d-flex justify-center content-center">
            <div class="image-wrapper image-background h-100 image-blur-12 image-overlay-4">
              <img src="../assets/Banners/banner 1.png" class="h-100 w-100" />
            </div>
            <h6 class="vw:font-sm uppercase m-auto color-white">{{ setFacultadName }}</h6>
          </div>

          <div class="vw:w-80 vw:h-80 p-absolute top left vw:mt-25 vw:ml-230 overflow-hidden">
            <div class="image-wrapper h-100">
              <img src="../assets/Extras/Personitas/Personitas-04.png" alt="" />
            </div>
          </div>
          <div class="vw:w-80 vw:h-80 p-absolute top right vw:mt-25 vw:mr-230 overflow-hidden">
            <div class="image-wrapper h-100">
              <img src="../assets/Extras/Personitas/Personitas-03.png" alt="" />
            </div>
          </div>

          <div class="vw:w-120 vw:h-120 p-absolute bottom left vw:mb-0 vw:ml-50 overflow-hidden">
            <div class="image-wrapper h-100">
              <img src="../assets/Extras/Personitas/Personitas-02.png" alt="" />
            </div>
          </div>

          <div class="vw:w-120 vw:h-120 p-absolute bottom right vw:mb-0 vw:mr-50 overflow-hidden">
            <div class="image-wrapper h-100">
              <img src="../assets/Extras/Personitas/Personitas-05.png" alt="" />
            </div>
          </div>

          <div class="p-absolute inset m-auto d-flex justify-center" :class="rowWidth">
            <div class="row w-100 justify-center m-auto color-baby-powder" :class="rowStart">
              <!----------------------------------------------------------------->
              <div class="vw:w-200 vw:h-120" v-for="carrera in carreras" :key="carrera.index">
                <div class="w-100 h-100 p-absolute inset" @click="setStand(carrera)">
                  <!----------------------------------------------------------------->
                  <keep-alive>
                    <div class="image-wrapper p-absolute inset overflow-hidden cursor-pointer">
                      <keep-alive>
                        <img :src="require('@/assets/Stand/modulo.png')" alt="modulo" style="transform: scale(1.9)" />
                      </keep-alive>
                    </div>
                  </keep-alive>
                  <!----------------------------------------------------------------->

                  <div class="vw:w-200 overflow-hidden vw:h-12 p-absolute top left vw:mt-36 vw:ml-0 d-flex justify-center">
                    <h1 class="m-auto vw:font-xs uppercase color-baby-powder">{{ carrera.title.rendered }}</h1>
                  </div>

                  <div
                    class="cursor-pointer depth-1 vw:w-20 vw:h-20 p-absolute bottom left vw:mb-26 vw:ml-61 overflow-hidden border-white-fade-8 border-solid border-w-1 round-3 depth-1 bg-white"
                  >
                    <div class="image-wrapper h-100">
                      <img :src="carrera.acf.logo" alt="carrera" />
                    </div>
                  </div>
                  <!----------------------------------------------------------------->

                  <div
                    class="cursor-pointer depth-1 vw:w-30 vw:h-50 p-absolute bottom left vw:mb-16 vw:ml-19 overflow-hidden border-white-fade-8 border-solid border-w-1 round-3 depth-1"
                  >
                    <div class="image-wrapper h-100">
                      <img
                        src="http://openweek2021.wh100.pucmm.edu.do/wp-content/uploads/2021/03/arte-general-scaled.jpg"
                        v-if="!carrera.acf.banner_1"
                      />
                      <img :src="carrera.acf.banner_1" alt="banner_1" v-else />
                    </div>
                  </div>
                  <!----------------------------------------------------------------->

                  <div
                    class="cursor-pointer depth-1 vw:w-30 vw:h-50 p-absolute bottom right vw:mb-16 vw:mr-2 overflow-hidden border-white-fade-8 border-solid border-w-1 round-3 depth-1"
                  >
                    <div class="image-wrapper h-100">
                      <img
                        src="http://openweek2021.wh100.pucmm.edu.do/wp-content/uploads/2021/03/arte-general-scaled.jpg"
                        alt="banner_2"
                        v-if="!carrera.acf.banner_2"
                      />
                      <img :src="carrera.acf.banner_2" alt="banner_2" v-else />
                    </div>
                  </div>

                  <!----------------------------------------------------------------->
                </div>
              </div>
              <!----------------------------------------------------------------->
            </div>
          </div>
        </div>

        <component :is="standModel" v-if="selected_stand" :stand="selected_stand" />

        <div class="vw:w-20 vw:h-20 d-flex justify-center p-absolute top right vw:mt-25 vw:mr-25" v-if="closable && selected_stand">
          <i class="cursor-pointer uil-multiply mt-0 mr-0 mb-0 ml-auto font-xl color-white" @click="selected_stand = false" />
        </div>
      </div>
    </div>
    <!----------------------------------------------------------------->
  </div>
</template>

<script>
import Stand_standar from "@/components/Stand-standar";
import Stand_tep from "@/components/Stand-tep";
import Stand_AE from "@/components/Stand-AE";
export default {
  data() {
    return {
      standModel: "",
      selected_stand: "",
      closable: true,
      facultad_ID: "facultad id : if u see this, it means im not working",
      facultad_Slug: "facultad slug : if u see this, it means im not working",
      facultad_Name: "facultad name : if u see this, it means im not working",
      stands: [],
      carreras: []
    };
  },
  async mounted() {
    //console.log(this.$route.meta.city)
    await this.fetchEverything();
  },
  computed: {
    facultad_vueParam_To_wpSlug() {
      //
      //se utiliza para encontrar la facultad
      //las facultades estan declaradas como categorias en wordpress
      //
      return this.$route.params.facultad.normalize("NFD").replace(/[\u0300-\u036f]/g, ""); //con esto estoy removiendo las tildes
    },
    rowWidth() {
      switch (this.facultad_vueParam_To_wpSlug) {
        case "ciencias-de-la-salud":
          return "vw:w-500";
        default:
          return "vw:w-700";
      }
    },
    rowStart() {
      switch (this.facultad_vueParam_To_wpSlug) {
        case "ciencias-e-ingenierias":
          return "vw:mb-10";
        case "ciencias-de-la-salud":
          return "vw:mb-70";
        case "ciencias-economicas-y-administrativas":
          return "vw:mb-70";
        case "ciencias-sociales-humanidades-y-artes":
          return "vw:mb-10";
        default:
          return "";
      }
    },
    setFacultadName() {
      switch (this.facultad_vueParam_To_wpSlug) {
        case "ciencias-e-ingenierias":
          return "ciencias e ingenierías";
        case "ciencias-de-la-salud":
          return "ciencias de la salud";
        case "ciencias-economicas-y-administrativas":
          return "ciencias económicas y administrativas";
        case "ciencias-sociales-humanidades-y-artes":
          return "ciencias sociales, humanidades y artes";
        case "servicios-estudiantiles":
          return "servicios estudiantiles";
        case "investigacion":
          return "investigación";
        case "carreras-tecnicas":
          return "carreras técnicas";
        default:
          return "";
      }
    }
  },
  methods: {
    facultadBySlug: async function () {
      //
      //se utiliza para obtener la facultad usando el slug que wordpress le asigna
      //
      await this.$axios
        .get(`http://openweek2021.wh100.pucmm.edu.do/wp-json/wp/v2/categories?slug=${this.facultad_vueParam_To_wpSlug}`)
        .then((facultad) => {
          this.facultad_ID = facultad.data[0].id;
          this.facultad_Slug = facultad.data[0].slug;
          this.facultad_Name = facultad.data[0].name;
        })
        .catch(console.log);
    },
    carrerasByCategoryID: async function () {
      //
      //se utiliza para obtener todas las carreras que tengan esta facultad/categoria
      //
      await this.$axios
        .get(`http://openweek2021.wh100.pucmm.edu.do/wp-json/wp/v2/stands?categories=${this.facultad_ID}`)
        .then((stands) => {
          this.stands = stands.data;
        })
        .catch(console.log);

      for (let carrera of this.stands) {
        if (this.facultad_vueParam_To_wpSlug == "carreras-tecnicas") {
          this.setStand(carrera);
          this.closable = false;
        } else if (this.facultad_vueParam_To_wpSlug == "investigacion") {
          this.setStand(carrera);
          this.closable = false;
        } else {
          this.carreras.push(carrera);
          this.closable = true;
        }
      }
    },
    removeMarkedStands: function () {
      for (let carrera of this.carreras) {
        //console.log(carrera);
        if (carrera.acf.campus) {
          if (carrera.acf.campus != "" && carrera.acf.campus.toLowerCase() != this.$route.meta.city) {
            this.carreras.splice(carrera);
          }
        }
      }
    },
    fetchEverything: async function () {
      this.selected_stand = "";
      this.stands = [];
      this.carreras = [];
      await this.facultadBySlug();
      await this.carrerasByCategoryID();
      this.removeMarkedStands();
    },
    setStand: async function (carrera) {
      await this.chooseStandModel(carrera);
      this.selected_stand = carrera;
    },
    chooseStandModel: function (carrera) {
      //console.log(carrera.slug);
      switch (carrera.slug) {
        case "asistencia-economica":
          this.standModel = Stand_AE;
          break;
        case "tep":
          this.standModel = Stand_tep;
          break;
        case "investigacion":
          this.standModel = Stand_standar;
          break;
        default:
          this.standModel = Stand_standar;
          break;
      }
    }
  },
  watch: {
    facultad_vueParam_To_wpSlug: function () {
      this.fetchEverything();
    }
  }
};
</script>
