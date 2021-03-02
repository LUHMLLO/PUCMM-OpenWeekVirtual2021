<template>
  <div id="app_container">
    <div v-if="this.$route.meta.name == 'inicio'">
      <h1>hello inicio</h1>
      <router-link :to="this.$route.params.city + '/conferencias'" class="d-block"> conferencias </router-link>
      <router-link :to="this.$route.params.city + '/facultades/x'" class="d-block"> facultades </router-link>
    </div>

    <router-view></router-view>
  </div>
</template>

<script>
export default {};
</script>
