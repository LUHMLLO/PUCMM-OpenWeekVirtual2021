<template>
  <div class="d-flex">
    <router-link to="/" class="p-x-5 d-inline-flex text-center align-center">
      <small class="font-sm font-medium uppercase">Calendario</small>
    </router-link>

    <router-link :to="route.path" class="p-x-5 d-inline-flex text-center align-center" v-for="(route, index) in NewRouteList" :key="index">
      <small class="font-sm font-medium uppercase">{{ route.name }}</small>
    </router-link>

    <router-link to="/" class="p-x-5 d-inline-flex text-center align-center">
      <small class="font-sm font-medium uppercase">Contacto</small>
    </router-link>
    <router-link to="/" class="p-x-5 d-inline-flex text-center align-center">
      <small class="font-sm font-medium uppercase">Mapa de sitio</small>
    </router-link>
    <router-link to="/" class="pl-5 d-inline-flex text-center align-center">
      <small class="font-sm font-medium uppercase">Ayuda</small>
    </router-link>
  </div>
</template>

<script>
export default {
  computed: {
    NewRouteList() {
      let New_Route = [];
      this.$router.options.routes.forEach((route) => {
        if (route.meta.city == this.$route.meta.city) {
          switch (route.meta.isOnMenu) {
            case undefined:
              break;
            default:
              New_Route.push({ path: route.path, name: route.meta.name });
              break;
          }
        }
      });
      return New_Route;
    }
  }
};
</script>
