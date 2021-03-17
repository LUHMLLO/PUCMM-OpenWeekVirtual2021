<template>
  <header id="slider" class="w-100 slider overflow-x-hidden">
    <div class="slide image-wrapper h-100">
      <img src="@/assets/landing/banner1.png" alt="banner" />
    </div>
    <div class="slide image-wrapper h-100">
      <img src="@/assets/landing/banner2.png" alt="banner" />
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
