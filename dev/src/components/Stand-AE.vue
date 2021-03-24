<template>
  <div id="stand">
    <!----------------------------------------------------------------->
    <div class="w-100 p-relative overflow-hidden">
      <div class="vw:w-1000 vw:h-420 overflow-hidden p-relative">
        <!----------------------------------------------------------------->
        <div class="image-background">
          <img src="@/assets/Stand/stand.jpg" alt="bg" />
          <img src="@/assets/Stand/furniture.png" alt="bg" class="" />
          <div id="ColorHueDiv" class="color-mask bg-amber-darken-1" />
          <img src="@/assets/Stand/light.png" alt="bg" class="saturate opacity-20" />
          <img src="@/assets/Stand/shadow.png" alt="bg" class="contrast opacity-20" />
        </div>

        <!----------------------------------------------------------------->
        <div class="vw:w-192 vw:h-108 p-absolute top left vw:mt-180 vw:ml-450 d-flex justify-center depth-1" v-if="videoListFromStand">
          <div class="inset p-absolute w-100 h-100 cursor-pointer z-index-10" @click="toggleVideoPlayerModal" />
          <VideoPlayer :VideoSrc="video.url" style="pointer-events: none !important" v-for="video in videoListFromStand" :key="video.index" />
        </div>
        <!----------------------------------------------------------------->
        <div class="p-absolute inset w-100 h-100 d-flex justify-center z-index-10" v-if="videoPlayerModal">
          <div class="cursor-pointer w-100 h-100 bg-black-fade-8 p-absolute inset" @click="toggleVideoPlayerModal" />
          <div class="vw:w-800 vw:h-240 depth-6-grey-darken-4 m-auto">
            <div class="row justify-center content-center">
              <div class="col-3 vw:h-240 m-auto" v-for="video in videoListFromStand" :key="video.index">
                <VideoPlayer :VideoSrc="video.url" />
              </div>
            </div>
          </div>
        </div>
        <!----------------------------------------------------------------->

        <div class="vw:w-600 vw:h-50 p-absolute top left vw:mt-59 vw:ml-50 d-flex justify-center">
          <h1 class="m-auto vw:font-2xl uppercase color-baby-powder">{{ titulo }}</h1>
        </div>

        <div class="vw:w-80 vw:h-80 p-absolute bottom left vw:mb-42 vw:ml-255">
          <div class="w-100 h-100 overflow-hidden border-white-fade-8 border-solid border-w-3 round-6 bg-white">
            <img :src="logo" alt="stand" class="w-100 h-100" />
          </div>
        </div>

        <div class="vw:w-190 vw:h-20 p-absolute bottom left vw:mb-105 vw:ml-450 d-flex justify-center overflow-hidden">
          <a @click="expand_PDF(programa)" class="vw:w-20 vw:h-20 d-inline-flex justify-center m-x-4" v-if="this.programa">
            <div class="image-wrapper">
              <img src="@/assets/Extras/icon_calendar.png" alt="social" />
            </div>
          </a>
          <a :href="'mailto:' + this.mail" class="vw:w-20 vw:h-20 d-inline-flex justify-center m-x-4" v-if="this.mail">
            <div class="image-wrapper">
              <img src="@/assets/Extras/icon_mail.png" alt="social" />
            </div>
          </a>
          <a :href="this.facebook" target="_blank" class="vw:w-20 vw:h-20 d-inline-flex justify-center m-x-4" v-if="this.facebook">
            <div class="image-wrapper">
              <img src="@/assets/Extras/icon_facebook.png" alt="social" />
            </div>
          </a>
          <a :href="this.instagram" target="_blank" class="vw:w-20 vw:h-20 d-inline-flex justify-center m-x-4" v-if="this.instagram">
            <div class="image-wrapper">
              <img src="@/assets/Extras/icon_instagram.png" alt="social" />
            </div>
          </a>
          <a :href="this.twitter" target="_blank" class="vw:w-20 vw:h-20 d-inline-flex justify-center m-x-4" v-if="this.twitter">
            <div class="image-wrapper">
              <img src="@/assets/Extras/icon_twitter.png" alt="social" />
            </div>
          </a>
          <a :href="this.youtube" target="_blank" class="vw:w-20 vw:h-20 d-inline-flex justify-center m-x-4" v-if="this.youtube">
            <div class="image-wrapper">
              <img src="@/assets/Extras/icon_youtube.png" alt="social" />
            </div>
          </a>
        </div>

        <div class="vw:w-126 vw:h-250 p-absolute bottom left vw:mb-35 vw:ml-35" v-if="banners[3]">
          <a
            :href="banners_URL[0].url"
            target="_blank"
            class="d-flex w-100 vw:h-120 overflow-hidden border-white-fade-8 border-solid border-w-2 round-4 depth-1 mt-0 mb-auto"
          >
            <img
              src="http://openweek2021.wh100.pucmm.edu.do/wp-content/uploads/2021/03/arte-general-scaled.jpg"
              alt="banner_2"
              class="w-100 h-100"
              v-if="!banners[0].img"
            />
            <img :src="banners[0].img" alt="banner_2" class="w-100 h-100" v-else />
          </a>
          <a
            :href="banners_URL[3].url"
            target="_blank"
            class="d-flex w-100 vw:h-120 overflow-hidden border-white-fade-8 border-solid border-w-2 round-4 depth-1 mt-auto mb-0"
          >
            <img
              src="http://openweek2021.wh100.pucmm.edu.do/wp-content/uploads/2021/03/arte-general-scaled.jpg"
              alt="banner_2"
              class="w-100 h-100"
              v-if="!banners[3].img"
            />
            <img :src="banners[3].img" alt="banner_2" class="w-100 h-100" v-else />
          </a>
        </div>

        <div class="vw:w-126 vw:h-230 p-absolute bottom left vw:mb-40 vw:ml-35" v-else>
          <a
            :href="banners_URL[0].url"
            target="_blank"
            class="d-flex w-100 h-100 overflow-hidden border-white-fade-8 border-solid border-w-2 round-4 depth-1"
          >
            <img
              src="http://openweek2021.wh100.pucmm.edu.do/wp-content/uploads/2021/03/arte-general-scaled.jpg"
              alt="banner_1"
              class="w-100 h-100"
              v-if="!banners[0].img"
            />
            <img :src="banners[0].img" alt="banner_1" class="w-100 h-100" v-else />
          </a>
        </div>

        <div class="vw:w-126 vw:h-250 p-absolute bottom right vw:mb-35 vw:mr-85 d-flex flex-column justify-between">
          <a
            :href="banners_URL[1].url"
            target="_blank"
            class="d-flex w-100 vw:h-120 overflow-hidden border-white-fade-8 border-solid border-w-2 round-4 depth-1 mt-0 mb-auto"
          >
            <img
              src="http://openweek2021.wh100.pucmm.edu.do/wp-content/uploads/2021/03/arte-general-scaled.jpg"
              alt="banner_2"
              class="w-100 h-100"
              v-if="!banners[1].img"
            />
            <img :src="banners[1].img" alt="banner_2" class="w-100 h-100" v-else />
          </a>
          <a
            :href="banners_URL[2].url"
            target="_blank"
            class="d-flex w-100 vw:h-120 overflow-hidden border-white-fade-8 border-solid border-w-2 round-4 depth-1 mt-auto mb-0"
          >
            <img
              src="http://openweek2021.wh100.pucmm.edu.do/wp-content/uploads/2021/03/arte-general-scaled.jpg"
              alt="banner_2"
              class="w-100 h-100"
              v-if="!banners[2].img"
            />
            <img :src="banners[2].img" alt="banner_2" class="w-100 h-100" v-else />
          </a>
        </div>

        <div class="vw:w-110 vw:h-80 p-absolute bottom left vw:mb-165 vw:ml-275" v-if="isPDFS">
          <div
            class="vw:p-50 w-100 h-100 overflow-hidden border-white-fade-8 border-solid border-w-2 round-4 depth-1 bg-grey-darken-4 d-flex justify-center cursor-pointer"
            @click="toggle_PDF_Modal"
          >
            <div class="row overflow-hidden w-80 h-80 m-auto">
              <div class="col-12 p-0">
                <h5 class="vw:font-base mt-0 vw:mb-4" :class="[theme.color.accent]">Brochures</h5>
              </div>
              <div class="col-3 p-0" v-for="pdf in pdfs" :key="pdf.index">
                <div class="image-wrapper round-4 depth-1 overflow-hidden">
                  <img src="../assets/Extras/icon_pdf.png" alt="" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <!----------------------------------------------------------------->
    <div class="p-absolute inset w-100 h-100 d-flex justify-center z-index-10" v-if="showPdfModal">
      <div class="cursor-pointer w-100 h-100 bg-black-fade-6 p-absolute inset" @click="toggle_PDF_Modal" />
      <div class="vw:w-500 vw:h-340 depth-6-grey-darken-4 m-auto" :class="theme.background.primary">
        <div class="row offset-x-16 h-100 overflow-hidden overflow-y-scroll scroll-contain scrollbar-none" :class="[theme.background.secondary]">
          <div class="vw:w-173 vw:h-300 m-x-auto" v-for="pdf in pdfs" :key="pdf.index">
            <div class="cursor-pointer w-90 h-90 scrollbar-none overflow-hidden m-auto d-flex justify-center" @click="expand_PDF(pdf)">
              <div class="cursor-pointer p-absolute d-block bg-black-fade-1 inset w-100 h-100 z-index-10 m-auto"></div>
              <iframe :src="pdf" class="w-100 h-100 md:d-none" frameborder="0" scrolling="no"></iframe>
              <iframe
                :src="'https://docs.google.com/viewer?embedded=true&url=' + pdf"
                class="w-100 h-100 d-none md:d-block"
                frameborder="0"
                scrolling="no"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </div>
    <!----------------------------------------------------------------->
    <div class="p-absolute inset w-100 h-100 d-flex justify-center z-index-10" v-if="expandedPDF">
      <div class="cursor-pointer w-100 h-100 bg-black-fade-6 p-absolute inset" @click="close_expandedPDF_Modal" />
      <div class="vw:w-800 vw:h-380 depth-6-grey-darken-4 m-auto" :class="theme.background.primary">
        <iframe :src="this.expandedPDF" class="w-100 h-100 md:d-none" frameborder="0"></iframe>
        <iframe
          :src="'https://docs.google.com/viewer?embedded=true&url=' + this.expandedPDF"
          class="w-100 h-100 d-none md:d-block"
          frameborder="0"
        ></iframe>
      </div>
    </div>
    <!----------------------------------------------------------------->
  </div>
</template>

<script>
import videoplayer from "@/components/VideoPlayer";
export default {
  name: "Stand1",
  props: {
    stand: {
      type: Object
    }
  },
  components: {
    VideoPlayer: videoplayer
  },
  data() {
    return {
      toggle: false,
      showPdfModal: false,
      showExpandedPdfModal: false,
      expandedPDF: false,
      videoPlayerModal: false
    };
  },
  computed: {
    titulo() {
      return this.stand.title.rendered;
    },
    logo() {
      return this.stand.acf.logo;
    },
    banners() {
      let banners = [];
      if (this.stand.acf.banner_1) {
        banners.push({ img: this.stand.acf.banner_1 });
      }
      if (this.stand.acf.banner_2) {
        banners.push({ img: this.stand.acf.banner_2 });
      }
      if (this.stand.acf.banner_3) {
        banners.push({ img: this.stand.acf.banner_3 });
      }
      if (this.stand.acf.banner_4) {
        banners.push({ img: this.stand.acf.banner_4 });
      }
      return banners;
    },
    banners_URL() {
      let banners_urls = [];
      switch (this.$route.meta.city) {
        case "santiago":
          if (this.stand.acf.enlace_banner_1) {
            banners_urls.push({ url: this.stand.acf.enlace_banner_1 });
          }
          if (this.stand.acf.enlace_banner_2) {
            banners_urls.push({ url: this.stand.acf.enlace_banner_2 });
          }
          if (this.stand.acf.enlace_banner_3) {
            banners_urls.push({ url: this.stand.acf.enlace_banner_3 });
          }
          if (this.stand.acf.enlace_banner_4) {
            banners_urls.push({ url: this.stand.acf.enlace_banner_4 });
          }
          break;
        case "santodomingo":
          if (this.stand.acf.enlace_banner_1_2) {
            banners_urls.push({ url: this.stand.acf.enlace_banner_1_2 });
          } else {
            banners_urls.push({ url: this.stand.acf.enlace_banner_1 });
          }

          if (this.stand.acf.enlace_banner_2_2) {
            banners_urls.push({ url: this.stand.acf.enlace_banner_2_2 });
          } else {
            banners_urls.push({ url: this.stand.acf.enlace_banner_2 });
          }

          if (this.stand.acf.enlace_banner_2_3) {
            banners_urls.push({ url: this.stand.acf.enlace_banner_2_3 });
          } else {
            banners_urls.push({ url: this.stand.acf.enlace_banner_3 });
          }

          if (this.stand.acf.enlace_banner_2_4) {
            banners_urls.push({ url: this.stand.acf.enlace_banner_2_4 });
          } else {
            banners_urls.push({ url: this.stand.acf.enlace_banner_4 });
          }
          break;
      }
      return banners_urls;
    },
    videoListFromStand() {
      let videoList = [];
      switch (this.$route.meta.city) {
        case "santiago":
          if (this.stand.acf.video_1_1) {
            videoList.push({ url: this.stand.acf.video_1_1 });
          }
          if (this.stand.acf.video_1_2) {
            videoList.push({ url: this.stand.acf.video_1_2 });
          }
          if (this.stand.acf.video_1_3) {
            videoList.push({ url: this.stand.acf.video_1_3 });
          }
          if (this.stand.acf.video_1_4) {
            videoList.push({ url: this.stand.acf.video_1_4 });
          }
          break;
        case "santodomingo":
          if (this.stand.acf.video_2_1) {
            videoList.push({ url: this.stand.acf.video_2_1 });
          }
          if (this.stand.acf.video_2_2) {
            videoList.push({ url: this.stand.acf.video_2_2 });
          }
          if (this.stand.acf.video_2_3) {
            videoList.push({ url: this.stand.acf.video_2_3 });
          }
          if (this.stand.acf.video_2_4) {
            videoList.push({ url: this.stand.acf.video_2_4 });
          }
          break;
      }
      return videoList;
    },
    programa() {
      let pdf = false;
      switch (this.$route.meta.city) {
        case "santiago":
          pdf = this.stand.acf.programa_1;
          break;
        case "santodomingo":
          pdf = this.stand.acf.programa_2;
          break;
      }
      return pdf;
    },
    mail() {
      let mail = false;
      switch (this.$route.meta.city) {
        case "santiago":
          mail = this.stand.acf.correo_1;
          break;
        case "santodomingo":
          mail = this.stand.acf.correo_2;
          break;
      }
      return mail;
    },
    facebook() {
      let facebook = false;
      switch (this.$route.meta.city) {
        case "santiago":
          facebook = this.stand.acf.facebook_1;
          break;
        case "santodomingo":
          facebook = this.stand.acf.facebook_2;
          break;
      }
      return facebook;
    },
    instagram() {
      let instagram = false;
      switch (this.$route.meta.city) {
        case "santiago":
          instagram = this.stand.acf.instagram_1;
          break;
        case "santodomingo":
          instagram = this.stand.acf.instagram_2;
          break;
      }
      return instagram;
    },
    twitter() {
      let twitter = false;
      switch (this.$route.meta.city) {
        case "santiago":
          twitter = this.stand.acf.twitter_1;
          break;
        case "santodomingo":
          twitter = this.stand.acf.twitter_2;
          break;
      }
      return twitter;
    },
    youtube() {
      let youtube = false;
      switch (this.$route.meta.city) {
        case "santiago":
          youtube = this.stand.acf.youtube_1;
          break;
        case "santodomingo":
          youtube = this.stand.acf.youtube_2;
          break;
      }
      return youtube;
    },
    pdfs() {
      let pdf_array = [];
      //console.log(this.stand.acf);
      if (this.stand.acf.pdfs_divididos_por_campus == true) {
        switch (this.$route.meta.city) {
          case "santiago":
            if (this.stand.acf.pdf_1) {
              pdf_array.push(this.stand.acf.pdf_1);
            }
            if (this.stand.acf.pdf_2) {
              pdf_array.push(this.stand.acf.pdf_2);
            }
            if (this.stand.acf.pdf_3) {
              pdf_array.push(this.stand.acf.pdf_3);
            }
            if (this.stand.acf.pdf_4) {
              pdf_array.push(this.stand.acf.pdf_4);
            }
            if (this.stand.acf.pdf_5) {
              pdf_array.push(this.stand.acf.pdf_5);
            }
            if (this.stand.acf.pdf_6) {
              pdf_array.push(this.stand.acf.pdf_6);
            }
            if (this.stand.acf.pdf_7) {
              pdf_array.push(this.stand.acf.pdf_7);
            }
            if (this.stand.acf.pdf_8) {
              pdf_array.push(this.stand.acf.pdf_8);
            }
            if (this.stand.acf.pdf_9) {
              pdf_array.push(this.stand.acf.pdf_9);
            }
            if (this.stand.acf.pdf_10) {
              pdf_array.push(this.stand.acf.pdf_10);
            }
            break;
          case "santodomingo":
            if (this.stand.acf.pdf_1_SCD) {
              pdf_array.push(this.stand.acf.pdf_1_SCD);
            }
            if (this.stand.acf.pdf_2_SCD) {
              pdf_array.push(this.stand.acf.pdf_2_SCD);
            }
            if (this.stand.acf.pdf_3_SCD) {
              pdf_array.push(this.stand.acf.pdf_3_SCD);
            }
            if (this.stand.acf.pdf_4_SCD) {
              pdf_array.push(this.stand.acf.pdf_4_SCD);
            }
            if (this.stand.acf.pdf_5_SCD) {
              pdf_array.push(this.stand.acf.pdf_5_SCD);
            }
            if (this.stand.acf.pdf_6_SCD) {
              pdf_array.push(this.stand.acf.pdf_6_SCD);
            }
            if (this.stand.acf.pdf_7_SCD) {
              pdf_array.push(this.stand.acf.pdf_7_SCD);
            }
            if (this.stand.acf.pdf_8_SCD) {
              pdf_array.push(this.stand.acf.pdf_8_SCD);
            }
            if (this.stand.acf.pdf_9_SCD) {
              pdf_array.push(this.stand.acf.pdf_9_SCD);
            }
            if (this.stand.acf.pdf_10_SCD) {
              pdf_array.push(this.stand.acf.pdf_10_SCD);
            }
            break;
        }
      } else {
        if (this.stand.acf.pdf_1) {
          pdf_array.push(this.stand.acf.pdf_1);
        }
        if (this.stand.acf.pdf_2) {
          pdf_array.push(this.stand.acf.pdf_2);
        }
        if (this.stand.acf.pdf_3) {
          pdf_array.push(this.stand.acf.pdf_3);
        }
        if (this.stand.acf.pdf_4) {
          pdf_array.push(this.stand.acf.pdf_4);
        }
        if (this.stand.acf.pdf_5) {
          pdf_array.push(this.stand.acf.pdf_5);
        }
        if (this.stand.acf.pdf_6) {
          pdf_array.push(this.stand.acf.pdf_6);
        }
        if (this.stand.acf.pdf_7) {
          pdf_array.push(this.stand.acf.pdf_7);
        }
        if (this.stand.acf.pdf_8) {
          pdf_array.push(this.stand.acf.pdf_8);
        }
        if (this.stand.acf.pdf_9) {
          pdf_array.push(this.stand.acf.pdf_9);
        }
        if (this.stand.acf.pdf_10) {
          pdf_array.push(this.stand.acf.pdf_10);
        }
      }
      return pdf_array;
    },
    isPDFS() {
      let pdfslenght = Object.keys(this.pdfs).length;
      if (pdfslenght > 0) {
        return true;
      } else {
        return false;
      }
    }
  },
  methods: {
    toggle_PDF_Modal: function () {
      this.showPdfModal = !this.showPdfModal;
    },
    toggle_expandedPDF_Modal: function () {
      this.expandedPDF = "";
      this.showExpandedPdfModal = false;
    },
    close_expandedPDF_Modal: function () {
      this.showPdfModal = false;
      this.expandedPDF = "";
      this.showExpandedPdfModal = false;
    },
    toggleVideoPlayerModal: function () {
      this.videoPlayerModal = !this.videoPlayerModal;
    },
    expand_PDF: function (pdf) {
      this.expandedPDF = "";
      this.showPdfModal = !this.showPdfModal;
      this.expandedPDF = pdf;
      this.showExpandedPdfModal = !this.showExpandedPdfModal;
    }
  }
};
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
