<template>
  <div :id="this.$route.meta.city + '_conferencias'" class="p-relative overflow-hidden">
    <div class="w-100 h-100 d-flex content-center justify-center p-relative">
      <router-link :to="'/' + $route.meta.city + '/auditorio-1'" class="vw:w-150 vw:h-200 depth-6 p-absolute left bottom mb-50 ml-50">
        <div class="image-wrapper image-background image-overlay-2">
          <img src="@/assets/auditorium/auditorio-1.png" alt="" />
        </div>
        <div class="w-100 h-100 d-flex backdrop-blur-2 content-center justify-center">
          <h6 class="uppercase vw:font-lg text-center m-auto" :class="[theme.secondary_color]">Auditorio 1</h6>
        </div>
      </router-link>

      <router-link :to="'/' + $route.meta.city + '/auditorio-2'" class="vw:w-150 vw:h-200 depth-6 p-absolute bottom mb-50 ml-auto mr-auto">
        <div class="image-wrapper image-background image-overlay-2">
          <img src="@/assets/auditorium/auditorio-2.png" alt="" />
        </div>
        <div class="w-100 h-100 d-flex backdrop-blur-2 content-center justify-center">
          <h6 class="uppercase vw:font-lg text-center m-auto" :class="[theme.secondary_color]">Auditorio 2</h6>
        </div>
      </router-link>

      <router-link :to="'/' + $route.meta.city + '/auditorio-3'" class="vw:w-150 vw:h-200 depth-6 p-absolute right bottom mb-50 mr-50">
        <div class="image-wrapper image-background image-overlay-2">
          <img src="@/assets/auditorium/auditorio-3.png" alt="" />
        </div>
        <div class="w-100 h-100 d-flex backdrop-blur-2 content-center justify-center">
          <h6 class="uppercase vw:font-lg text-center m-auto" :class="[theme.secondary_color]">Auditorio 3</h6>
        </div>
      </router-link>
    </div>
  </div>
</template>

<script>
export default {
  name: "conferencias"
};
</script>
