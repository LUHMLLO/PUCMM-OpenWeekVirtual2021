<template>
  <div id="navbar" class="navbar" :class="[floatingNavbar]">
    <div class="navbar-content container">
      <div class="navbar-section">
        <router-link to="/" class="d-flex content-center">
          <div class="width-100 overflow-hidden d-inline-block m-y-auto">
            <div class="image-wrapper">
              <img src="@/assets/brand/icon.png" alt="logo" />
            </div>
          </div>
          <div class="d-inline-block m-y-auto ml-16" v-if="hideonlanding">
            <h1 class="mb-0 font-2xl">PUCMM</h1>
            <h3 class="mt-0 font-base">OPEN WEEK</h3>
          </div>
        </router-link>
      </div>
      <div class="navbar-section">
        <SiteRoutes :class="[setRouteLinksColor]" v-if="hideonlanding" />
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "Navbar",
  computed: {
    hideonlanding() {
      switch (this.$route.meta.name) {
        case "Welcome":
          return false;
        default:
          return true;
      }
    },
    floatingNavbar() {
      switch (this.$route.meta.type) {
        case "general":
          return "pt-50";
        default:
          return "p-y-16 " + this.theme.secondary_background;
      }
    },
    setRouteLinksColor() {
      switch (this.$route.meta.type) {
        case "general":
          return this.theme.secondary_color;
        default:
          return this.theme.primary_color;
      }
    }
  }
};
</script>
