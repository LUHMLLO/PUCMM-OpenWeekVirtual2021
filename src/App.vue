<template>
  <div id="app" class="font-sans w-100 h-100">
    <Loading v-if="isPageLoading" />
    <div v-else>
      <div class="sm:d-none">
        <Navbar />
        <router-view />
        <Footer />
      </div>
      <MovilAlert />
    </div>
  </div>
</template>

<script>
export default {
  components: {
    Loading: () => import("@/components/Loading"),
    Navbar: () => import("@/components/Navbar"),
    Footer: () => import("@/components/Footer"),
    MovilAlert: () => import("@/components/MovilAlert")
  },
  computed: {
    isPageLoading() {
      return this.$root.loading;
    }
  }
};
</script>
