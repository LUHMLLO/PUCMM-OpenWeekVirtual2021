<template>
  <div id="app" class="font-sans w-100 h-100">
    <div class="sm:d-none">
      <Navbar />
      <router-view />
      <Footer />
    </div>
    <MovilAlert />
  </div>
</template>

<script>
export default {
  components: {
    Navbar: () => import("@/components/Navbar"),
    Footer: () => import("@/components/Footer"),
    MovilAlert: () => import("@/components/MovilAlert")
  }
};
</script>

