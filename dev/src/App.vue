<template>
  <div
    id="app"
    class="font-sans w-100 vh:h-1000 overflow-hidden"
    :class="[theme.background.primary, theme.color.primary, sidebarState ? '' : 'overflow-y-scroll']"
  >
    <Loading v-if="isPageLoading" />
    <div>
      <div class="xs:d-none">
        <Navbar />
        <Sidebar />
        <router-view />
        <Footer />
      </div>
      <MovilAlert />
    </div>
  </div>
</template>

<script>
import sidebar from "@/components/Sidebar";
import loading from "@/components/Loading";
export default {
  components: {
    Loading: loading,
    Navbar: () => import("@/components/Navbar"),
    Sidebar: sidebar,
    Footer: () => import("@/components/Footer"),
    MovilAlert: () => import("@/components/MovilAlert")
  },
  mounted() {
    this.$gtag.event("login", { method: "Google" });
  },
  computed: {
    isPageLoading() {
      return this.$root.loading;
    },
    computedMenuItems() {
      return this.menuItems;
    }
  }
};
</script>

<style>
@import url("https://fonts.googleapis.com/css2?family=Open+Sans&display=swap");
h1,
h2,
h3,
h4,
h5,
h6,
p,
span,
ul,
li,
ol,
a,
small,
button {
  font-family: "Open Sans", sans-serif !important;
}
img {
  pointer-events: none !important;
  user-select: none !important;
}
* {
  user-select: none !important;
  -webkit-tap-highlight-color: rgba(0, 0, 0, 0) !important;
  -webkit-tap-highlight-color: transparent !important;
}
.landing-icon-color {
  fill: white !important;
}
.font-helvetic {
  font-family: "Helvetica", sans-serif !important;
}
</style>
