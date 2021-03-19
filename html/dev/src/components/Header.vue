<template>
  <header id="slider" class="w-100 slider overflow-x-hidden">
    <div class="slide image-wrapper h-100">
      <keep-alive>
        <img src="http://openweek2021.wh100.pucmm.edu.do/wp-content/uploads/2021/03/banner-1.png" alt="banner" />
      </keep-alive>
    </div>
    <div class="slide image-wrapper h-100">
      <keep-alive>
        <img src="http://openweek2021.wh100.pucmm.edu.do/wp-content/uploads/2021/03/banner-2.png" alt="banner" />
      </keep-alive>
    </div>
  </header>
</template>


<script>
export default {
  data() {
    return {};
  },
  methods: {
    automaticSlider: function () {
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
