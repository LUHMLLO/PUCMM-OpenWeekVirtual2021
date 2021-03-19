<template>
  <div
    id="app"
    class="font-sans w-100 vh:h-1000 overflow-hidden"
    :class="[theme.background.primary, theme.color.primary, sidebarState ? '' : 'overflow-y-scroll']"
  >
    <Loading v-if="isPageLoading" />
    <div>
      <div class="xs:d-none">
        <Navbar :menuItems="computedMenuItems" />
        <Sidebar :menuItems="computedMenuItems" />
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
          name: "Programa",
          route: "/programa",
          children: [{ name: "General" }, { name: "Lunes" }, { name: "Martes" }, { name: "Miércoles" }, { name: "Jueves" }, { name: "Viernes" }]
        },
        {
          name: "Tour Virtual",
          route: "/tourvirtual",
          children: [{ name: "Campus de Santiago" }, { name: "Campus de Santo Domingo" }]
        },
        {
          name: "Módulos Informativos",
          route: "/facultad/",
          children: [
            { name: "Ciencias económicas y Administrativas" },
            { name: "Ciencias Sociales, Humanidades y Artes" },
            { name: "Ciencias e ingenierías" },
            { name: "Ciencias de la Salud" },
            { name: "Carreras técnicas" },
            { name: "Investigación" },
            { name: "Servicios Estudiantiles" }
          ]
        },
        {
          name: "Auditorio",
          route: "/auditorio/",
          children: [{ name: "Campus de Santiago" }, { name: "Campus de Santo Domingo" }]
        }
      ]
    };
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
