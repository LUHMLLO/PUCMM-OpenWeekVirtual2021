<template>
  <div id="app" class="font-sans w-100 vh:h-1000 overflow-hidden" :class="[sidebarState || settingsState ? '' : 'overflow-y-scroll']">
    <Loading v-if="isPageLoading" />
    <div v-else>
      <div class="sm:d-none">
        <Navbar :menuItems="computedMenuItems" />
        <Sidebar :menuItems="computedMenuItems" />
        <Settings />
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
    Sidebar: () => import("@/components/Sidebar"),
    Settings: () => import("@/components/Settings"),
    Footer: () => import("@/components/Footer"),
    MovilAlert: () => import("@/components/MovilAlert")
  },
  computed: {
    isPageLoading() {
      return this.$root.loading;
    },
    computedMenuItems() {
      return this.menuItems;
    }
  },
  data() {
    return {
      menuItems: [
        {
          name: "Auditorio",
          route: "/auditorio/",
          children: [{ name: "Campus de Santiago" }, { name: "Campus de Santo Domingo" }]
        },
        {
          name: "Facultades",
          route: "/facultad/",
          children: [
            { name: "Ciencias Economicas y Administrativas" },
            { name: "Ciencias Sociales, Humanidades y Artes" },
            { name: "Ciencias e Ingenierias" },
            { name: "Ciencias de la Salud" }
          ]
        },
        {
          name: "Programa",
          children: [{ name: "Campus de Santiago" }, { name: "Campus de Santo Domingo" }]
        },
        {
          name: "Tour Virtual",
          children: [{ name: "Campus de Santiago" }, { name: "Campus de Santo Domingo" }]
        }
      ]
    };
  }
};
</script>
