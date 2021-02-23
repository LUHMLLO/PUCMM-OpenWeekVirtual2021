<template>
  <div class="d-flex content-center">
    <router-link :to="route.path" class="p-x-10 d-inline-flex text-center align-center m-y-auto" v-for="(route, index) in NewRouteList" :key="index">
      <small class="font-sm font-medium uppercase">{{ route.name }}</small>
    </router-link>

    <i class="uil uil-apps mt-auto mb-2 cursor-pointer font-base font-medium uppercase ml-10" @pointerdown.prevent="RightBar = !RightBar" />

    <div class="sidebar p-fixed top right vw:w-300" v-if="RightBar">
      <div class="p-fixed inset bg-black-fade-5 z-index-10 cursor-pointer" @pointerdown.prevent="RightBar = !RightBar" />
      <div class="sidebar-content z-index-11 vh:h-1000 overflow-hidden overflow-y-scroll depth-6" :class="[theme.primary_background]">
        <div class="sidebar-section"></div>
        <div class="sidebar-section p-25">
          <router-link to="/" class="d-inline-flex text-center align-center m-y-auto p-25">
            <small class="font-base font-medium uppercase">Calendario</small>
          </router-link>
          <router-link to="/" class="d-inline-flex text-center align-center m-y-auto p-25">
            <small class="font-base font-medium uppercase">Contacto</small>
          </router-link>
          <router-link to="/" class="d-inline-flex text-center align-center m-y-auto p-25">
            <small class="font-base font-medium uppercase">Mapa de sitio</small>
          </router-link>
        </div>
        <div class="sidebar-section p-25" v-if="this.$route.meta.switchable">
          <router-link :to="'/santiago/' + setRouteCity" class="d-inline-flex text-center align-center m-y-auto p-25">
            <small class="font-base font-medium uppercase">Santiago</small>
          </router-link>
          <router-link :to="'/santodomingo/' + setRouteCity" class="d-inline-flex text-center align-center m-y-auto p-25">
            <small class="font-base font-medium uppercase">SantoDomingo</small>
          </router-link>
        </div>
        <div class="sidebar-section"></div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      RightBar: false
    };
  },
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
    },
    setRouteCity() {
      switch (this.$route.meta.city) {
        case "santiago":
          return this.$route.meta.name;
        case "santodomingo":
          return this.$route.meta.name;
        default:
          return "";
      }
    }
  }
};
</script>
