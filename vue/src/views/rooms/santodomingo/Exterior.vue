<template>
  <div>
    <router-link :to="$route.meta.name + '/lobby'" class="d-flex content-center justify-center flex-column text-center p-50 p-absolute inset vw:w-350 vw:h-200 m-auto bg-white-fade-6 depth-6 backdrop-blur-6">
      <h1 class="vw:font-xl uppercase mb-0">PUCMM OPEN WEEK</h1>
      <h1 class="vw:font-4xl uppercase">{{this.$route.meta.name}}</h1>
    </router-link>
  </div>
</template>

<script>
export default {
  name: "Exterior"
};
</script>
