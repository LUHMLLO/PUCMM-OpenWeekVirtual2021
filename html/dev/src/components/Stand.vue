<template>
  <div id="stand">
    <!----------------------------------------------------------------->
    <div class="w-100 p-relative overflow-hidden">
      <div class="vw:w-1000 vw:h-420 overflow-hidden p-relative">
        <div class="image-background">
          <img src="@/assets/Stand/stand.jpg" alt="bg" />
          <img src="@/assets/Stand/furniture.png" alt="bg" class="" />
          <div id="ColorHueDiv" class="color-mask bg-amber-darken-1" />
          <img src="@/assets/Stand/light.png" alt="bg" class="saturate opacity-20" />
          <img src="@/assets/Stand/shadow.png" alt="bg" class="contrast opacity-20" />
        </div>

        <div class="vw:w-190 vw:h-110 p-absolute top left vw:mt-180 vw:ml-450 d-flex justify-center bg-black depth-1">
          <iframe
            width="100%"
            height="100%"
            src="https://www.youtube-nocookie.com/embed/myz-UNx8Jlc?controls=0"
            frameborder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowfullscreen
          ></iframe>
        </div>

        <div class="vw:w-600 vw:h-50 p-absolute top left vw:mt-59 vw:ml-50 d-flex justify-center">
          <h1 class="m-auto vw:font-2xl uppercase color-baby-powder">{{ titulo }}</h1>
        </div>

        <div class="vw:w-80 vw:h-80 p-absolute bottom left vw:mb-42 vw:ml-255">
          <div class="w-100 h-100 overflow-hidden border-white-8 border-solid border-w-3 round-6 bg-white">
            <img :src="logo" alt="stand" class="w-100 h-100" />
          </div>
        </div>

        <div class="vw:w-190 vw:h-20 p-absolute bottom left vw:mb-105 vw:ml-450 d-flex justify-center overflow-hidden">
          <a :href="'mailto:' + this.mail_1" class="vw:w-20 vw:h-20 d-inline-flex justify-center m-x-4" v-if="this.mail_1">
            <div class="image-wrapper">
              <img src="../assets/Extras/icon_mail.png" alt="social" />
            </div>
          </a>
          <a :href="'mailto:' + this.mail_2" class="vw:w-20 vw:h-20 d-inline-flex justify-center m-x-4" v-if="this.mail_2">
            <div class="image-wrapper">
              <img src="../assets/Extras/icon_mail.png" alt="social" />
            </div>
          </a>
          <a :href="this.facebook_1" target="_blank" class="vw:w-20 vw:h-20 d-inline-flex justify-center m-x-4" v-if="this.facebook_1">
            <div class="image-wrapper">
              <img src="../assets/Extras/icon_facebook.png" alt="social" />
            </div>
          </a>
          <a :href="this.facebook_2" target="_blank" class="vw:w-20 vw:h-20 d-inline-flex justify-center m-x-4" v-if="this.facebook_2">
            <div class="image-wrapper">
              <img src="../assets/Extras/icon_facebook.png" alt="social" />
            </div>
          </a>
          <a :href="this.instagram_1" target="_blank" class="vw:w-20 vw:h-20 d-inline-flex justify-center m-x-4" v-if="this.instagram_1">
            <div class="image-wrapper">
              <img src="../assets/Extras/icon_instagram.png" alt="social" />
            </div>
          </a>
          <a :href="this.instagram_2" target="_blank" class="vw:w-20 vw:h-20 d-inline-flex justify-center m-x-4" v-if="this.instagram_2">
            <div class="image-wrapper">
              <img src="../assets/Extras/icon_instagram.png" alt="social" />
            </div>
          </a>
          <a :href="this.twitter_1" target="_blank" class="vw:w-20 vw:h-20 d-inline-flex justify-center m-x-4" v-if="this.twitter_1">
            <div class="image-wrapper">
              <img src="../assets/Extras/icon_twitter.png" alt="social" />
            </div>
          </a>
          <a :href="this.twitter_2" target="_blank" class="vw:w-20 vw:h-20 d-inline-flex justify-center m-x-4" v-if="this.twitter_2">
            <div class="image-wrapper">
              <img src="../assets/Extras/icon_twitter.png" alt="social" />
            </div>
          </a>
          <a :href="this.youtube_1" target="_blank" class="vw:w-20 vw:h-20 d-inline-flex justify-center m-x-4" v-if="this.youtube_1">
            <div class="image-wrapper">
              <img src="../assets/Extras/icon_youtube.png" alt="social" />
            </div>
          </a>
          <a :href="this.youtube_2" target="_blank" class="vw:w-20 vw:h-20 d-inline-flex justify-center m-x-4" v-if="this.youtube_2">
            <div class="image-wrapper">
              <img src="../assets/Extras/icon_youtube.png" alt="social" />
            </div>
          </a>
        </div>

        <div class="vw:w-126 vw:h-230 p-absolute bottom left vw:mb-40 vw:ml-35">
          <div class="w-100 h-100 overflow-hidden border-white-8 border-solid border-w-2 round-4 depth-1">
            <img :src="require('@/assets/Carreras/arte-general.png')" alt="banner_1" class="w-100 h-100" v-if="!banner_1" />
            <img :src="banner_1" alt="banner_1" class="w-100 h-100" v-else />
          </div>
        </div>

        <div class="vw:w-126 vw:h-230 p-absolute bottom right vw:mb-40 vw:mr-85">
          <div class="w-100 h-100 overflow-hidden border-white-8 border-solid border-w-2 round-4 depth-1">
            <img :src="require('@/assets/Carreras/arte-general.png')" alt="banner_2" class="w-100 h-100" v-if="!banner_2" />
            <img :src="banner_2" alt="banner_2" class="w-100 h-100" v-else />
          </div>
        </div>
      </div>
    </div>
    <!----------------------------------------------------------------->
  </div>
</template>

<script>
export default {
  props: {
    stand: {
      type: Object
    }
  },
  data() {
    return {
      toggle: false
    };
  },
  computed: {
    titulo() {
      return this.stand.title.rendered;
    },
    logo() {
      return this.stand.acf.logo;
    },
    banner_1() {
      return this.stand.acf.banner_1;
    },
    banner_2() {
      return this.stand.acf.banner_2;
    },
    mail_1() {
      return this.stand.acf.correo_1;
    },
    facebook_1() {
      return this.stand.acf.facebook_1;
    },
    instagram_1() {
      return this.stand.acf.instagram_1;
    },
    twitter_1() {
      return this.stand.acf.twitter_1;
    },
    youtube_1() {
      return this.stand.acf.youtube_1;
    },
    mail_2() {
      return this.stand.acf.correo_2;
    },
    facebook_2() {
      return this.stand.acf.facebook_2;
    },
    instagram_2() {
      return this.stand.acf.instagram_2;
    },
    twitter_2() {
      return this.stand.acf.twitter_2;
    },
    youtube_2() {
      return this.stand.acf.youtube_2;
    }
  }
};

/*
export default {
  data() {
    return {
      standbyslug: ""
    };
  },
  mounted() {
    this.$axios
      .get("http://openweek.pucmm.edu.do/api/wp-json/wp/v2/stands?slug=nutricion-y-dietetica")
      .then(stand => {
        this.standbyslug = stand.data[0];
        console.log(this.stand);
      })
      .catch(console.log);
  },
  computed: {
    stand() {
      return this.standbyslug;
    }
  }
};
*/
</script>

<style scoped>
#ColorHueDiv {
  mask: url(#standcolorMask);
  -webkit-mask-image: url("../assets/Stand/color.svg");
  mask-image: url("../assets/Stand/color.svg");
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  width: 100% !important;
  height: 134% !important;
  margin: auto !important;
  overflow: hidden;
  object-fit: cover !important;
  filter: blur(6rem);
}
</style>
