import Vue from "vue";
Vue.mixin({
  data() {
    return {
      theme_light: {
        color: {
          primary: "color-dark-powder",
          secondary: "color-grey-darken-3",
          accent: "color-blue-darken-4",
          svg: {
            landing: "landing-icon-color"
          }
        },
        background: {
          primary: "bg-grey-lighten-4",
          secondary: "bg-white",
          accent: "bg-blue-darken-4",
          navbar: "bg-white"
        }
      },
      theme_dark: {
        color: {
          primary: "color-baby-powder",
          secondary: "color-grey-darken-3",
          accent: "color-blue-darken-3",
          svg: {
            landing: "landing-icon-color"
          }
        },
        background: {
          primary: "bg-dark-powder",
          secondary: "bg-graphite",
          accent: "bg-blue-darken-3",
          navbar: "bg-dark-powder"
        }
      }
    };
  },
  computed: {
    theme() {
      switch (this.themeState) {
        case true:
          return this.theme_dark;
        default:
          return this.theme_light;
      }
    }
  }
});
