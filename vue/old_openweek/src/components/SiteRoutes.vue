<template>
  <div class="d-flex content-center">
    <router-link :to="route.path" class="p-x-10 d-inline-flex text-center align-center m-y-auto" v-for="(route, index) in NewRouteList" :key="index">
      <small class="font-base font-medium uppercase">{{ route.name }}</small>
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
