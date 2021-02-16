<template>
  <div :id="this.$route.meta.city + '_lobby'" class="p-relative overflow-hidden">
    <div class="w-100 h-100 d-flex content-center justify-center p-relative">

      <router-link :to="'/' +$route.meta.city+ '/conferencias'" class="vw:w-150 vw:h-200 depth-6 p-absolute left bottom mb-50 ml-50">
        <div class="image-wrapper image-background image-overlay-2">
          <img src="@/assets/rooms/santodomingo/conferencias.png" alt="">
        </div>
        <div class="w-100 h-100 d-flex backdrop-blur-2 content-center justify-center">
          <h6 class="uppercase vw:font-lg text-center m-auto" :class="[theme.secondary_color]">Conferencias</h6>
        </div>
      </router-link>
      
      <router-link :to="'/' +$route.meta.city+ '/exhibicion'" class="vw:w-150 vw:h-200 depth-6 p-absolute right bottom mb-50 mr-50">
        <div class="image-wrapper image-background image-overlay-2">
          <img src="@/assets/rooms/santodomingo/exhibicion.png" alt="">
        </div>
        <div class="w-100 h-100 d-flex backdrop-blur-2 content-center justify-center">
          <h6 class="uppercase vw:font-lg text-center m-auto" :class="[theme.secondary_color]">Exhibicion</h6>
        </div>
      </router-link>

    </div>
  </div>
</template>

<script>
export default {
  name: "Lobby"
};
</script>
