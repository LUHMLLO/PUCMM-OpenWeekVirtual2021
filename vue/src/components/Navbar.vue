<template>
  <div id="navbar" class="navbar" :class="[floatingNavbar]">
    <div class="navbar-content container">
      <div class="navbar-section">
        <router-link to="/" class="width-116 overflow-hidden">
          <div class="image-wrapper">
            <img src="@/assets/brand/logo.png" alt="logo" />
          </div>
        </router-link>
      </div>
      <div class="navbar-section">
        <SiteRoutes :class="[setRouteLinksColor]"/>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "Navbar",
  computed: {
    floatingNavbar() {
      switch (this.$route.meta.type) {
        case "general":
          return "p-absolute z-index-11 top p-y-50";
        default:
          return "p-y-16 "+this.theme.secondary_background;
      }
    },
    setRouteLinksColor(){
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
