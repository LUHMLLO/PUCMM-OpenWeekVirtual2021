<template>
  <div id="auditorio">
    <!----------------------------------------------------------------->
    <div class="w-100 p-relative overflow-hidden">
      <div class="vw:w-1000 vw:h-420 overflow-hidden p-relative">
        <div class="image-background h-100">
          <keep-alive>
            <img src="@/assets/Salas/Auditorios/santiago4.png" alt="bg" />
          </keep-alive>
          <div class="p-absolute bg-black w-100 h-100 inset opacity-60"></div>
        </div>

        <div class="vw:w-50 vw:h-50 p-absolute vw:ml-65 vw:mb-110 bottom d-flex justify-center">
          <div class="image-wrapper">
            <img src="@/assets/Marca/pucmm_icon.png" alt="" />
          </div>
        </div>

        <div class="vw:w-500 vw:h-281 p-absolute inset m-auto d-flex justify-center bg-black depth-1">
          <VideoPlayer :VideoSrc="getVideo.video" v-if="getVideo" />
        </div>
      </div>
    </div>
    <!----------------------------------------------------------------->
  </div>
</template>

<script>
import videoplayer from "@/components/VideoPlayer";
export default {
  components: {
    VideoPlayer: videoplayer
  },
  data() {
    return {
      videourl: ""
    };
  },
  mounted() {
    this.fetchEverything();
  },
  computed: {
    getCity() {
      return this.$route.meta.city;
    },
    getVideo() {
      return this.videourl;
    }
  },
  methods: {
    getVideoByCity: async function () {
      await this.$axios
        .get(`http://openweek2021.wh100.pucmm.edu.do/wp-json/wp/v2/toursvirtuales`)
        .then((auditorio) => {
          switch (this.$route.meta.city) {
            case "santiago":
              this.videourl = auditorio.data[1].acf;
              break;
            case "santodomingo":
              this.videourl = auditorio.data[0].acf;
              break;
          }
          //console.log(this.videourl);
        })
        .catch(console.log);
    },
    fetchEverything: async function () {
      this.videourl = "";
      await this.getVideoByCity();
    }
  },
  beforeRouteEnter(to, from, next) {
    next((vm) => {
      vm.fetchEverything();
    });
  }
};
</script>
