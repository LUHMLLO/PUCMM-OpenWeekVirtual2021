<template>
  <div class="w-100 h-100">
    <router-link :to="'/' +$route.meta.city+ '/conferencias'" class="vw:w-105 vw:h-150 p-absolute top left vw:mt-205 vw:ml-177">
      <div class="text-center d-flex justify-center content-center p-relative w-100 vw:h-60 bg-blue-darken-4">
        <h1 class="m-auto vw:font-lg uppercase" :class="[theme.secondary_color]">Conferencias</h1>
      </div>
    </router-link>

    <div class="vw:w-200 vw:h-60 p-absolute top left right vw:mt-80 vw:ml-412 mr-auto">
      <div class="text-center d-flex justify-center content-center p-relative w-100 h-100 bg-blue-darken-4">
        <h1 class="m-auto vw:font-4xl uppercase" :class="[theme.secondary_color]">OPEN WEEK</h1>
      </div>
    </div>

    <router-link :to="'/' +$route.meta.city+ '/facultades'" class="vw:w-105 vw:h-150 p-absolute top right vw:mt-200 vw:mr-157">
      <div class="text-center d-flex justify-center content-center p-relative w-100 vw:h-60 bg-blue-darken-4">
        <h1 class="m-auto vw:font-lg uppercase" :class="[theme.secondary_color]">Facultades</h1>
      </div>
    </router-link>
  </div>
</template>

<script>
export default {
  name: "Exterior"
};
</script>
