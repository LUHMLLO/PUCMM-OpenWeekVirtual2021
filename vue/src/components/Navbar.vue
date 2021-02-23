<template>
  <div id="navbar" class="navbar" :class="[floatingNavbar, theme.secondary_background]">
    <div class="navbar-content container">
      <div class="navbar-section">
        <router-link to="/" class="width-116 overflow-hidden">
          <div class="image-wrapper">
            <img src="@/assets/brand/logo.png" alt="logo" />
          </div>
        </router-link>
      </div>
      <div class="navbar-section">
        <SiteRoutes />
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "Navbar",
  computed: {
    floatingNavbar() {
      return {
        "p-absolute z-index-11 top p-y-50": this.$route.meta.type != "room",
        "p-y-16": this.$route.meta.type == "room"
      };
    }
  }
};
</script>

/*
/* `${}` */
*/
