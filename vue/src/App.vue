<template>
  <component :is="setLayout" id="app" class="vh:h-1000 overflow-hidden overflow-scroll scrollbar-none overscroll-contain" :class="[theme.primary_background,theme.primary_color]">
    <router-view class="h-100"/>
  </component>
</template>

<script>
import GeneralLayout from "@/layouts/GeneralLayout";
export default {
  name: "App",
  computed: {
    setLayout() {
      switch(this.$route.meta.type){
        case "welcome":
          return "div";
        case "visualizer":
          return "div";
        default:
          return GeneralLayout;
      }
    }
  }
};
</script>
