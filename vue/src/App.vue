<template>
  <component :is="setLayout" id="app" class="font-sans vh:h-1000 overflow-hidden overflow-scroll scrollbar-none overscroll-contain" :class="[theme.primary_background, theme.primary_color]">
    <router-view class="h-100 sm:d-none" />
    <PortraitModeAlert />
  </component>
</template>

<script>
import GeneralLayout from "@/layouts/GeneralLayout";
export default {
  name: "App",
  components: {
    PortraitModeAlert: () => import("@/components/PortraitModeAlert")
  },
  computed: {
    setLayout() {
      switch (this.$route.meta.type) {
        case "general":
          return "div";
        case "visualizer":
          return "div";
        case "stand":
          return "div";
        default:
          return GeneralLayout;
      }
    }
  }
};
</script>
<style>
@import url("https://fonts.googleapis.com/css2?family=Heebo&display=swap");
h1,
h2,
h3,
h4,
h5,
h6,
p,
span,
label,
li,
ul,
a,
small {
  font-family: "Heebo", sans-serif;
}
</style>
