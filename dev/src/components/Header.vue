<template>
  <header id="slider" class="w-100 slider overflow-x-hidden">
    <!---------------->
    <div class="slide image-wrapper h-100" v-for="slide in bannersArray" :key="slide.index">
      <keep-alive>
        <img :src="slide.banner" alt="banner" />
      </keep-alive>
    </div>
    <!---------------->
  </header>
</template>

<script>
export default {
  data() {
    return {
      bannersArray: []
    };
  },
  async mounted() {
    await this.getBannerImages();
    //this.automatedSlider();
  },
  methods: {
    getBannerImages: async function () {
      await this.$axios
        .get(`http://openweek2021.wh100.pucmm.edu.do/wp-json/wp/v2/banners`)
        .then((banners) => {
          for (let banner of banners.data) {
            this.bannersArray.push(banner.acf);
          }
        })
        .catch(console.log);
    },
    automatedSlider: function () {
      const slider = document.getElementById("slider");
      const sliderWidth = slider.scrollWidth;

      self.setInterval(() => {
        if (slider.scrollLeft != sliderWidth) {
          slider.scrollLeft += sliderWidth
          console.log("im inifnite")
        }
        if (slider.scrollLeft == sliderWidth) {
          slider.scrollLeft -= sliderWidth
        }
      }, 1000);

      /*
      let sliders = document.querySelectorAll("#slider");
      for (let slider of sliders) {
        slider.children.forEach((child) => {
          
        });
        break;
      }
      */
    }
  }
};
</script>
