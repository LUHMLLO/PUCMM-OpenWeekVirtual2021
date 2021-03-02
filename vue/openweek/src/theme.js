import Vue from "vue";

Vue.mixin({
  data() {
    return {
      design_system: {
        spacing: "16"
      }
    };
  },
  computed: {
    theme() {
      return {
        padding: {
          p: "p-" + this.design_system.spacing,
          px: "p-x-" + this.design_system.spacing,
          py: "p-y-" + this.design_system.spacing,
          pt: "pt-" + this.design_system.spacing,
          pr: "pr-" + this.design_system.spacing,
          pb: "pb-" + this.design_system.spacing,
          pl: "pl-" + this.design_system.spacing
        },
        margin: {
          m: "m-" + this.design_system.spacing,
          mx: "m-x-" + this.design_system.spacing,
          my: "m-y-" + this.design_system.spacing,
          mt: "mt-" + this.design_system.spacing,
          mr: "mr-" + this.design_system.spacing,
          mb: "mb-" + this.design_system.spacing,
          ml: "ml-" + this.design_system.spacing
        },
        font: {
          heading: "font-4xl uppercase",
          title: "font-2xl uppercase",
          subtitle: "font-lg",
          content: "font-base",
          medium: "font-sm",
          small: "font-xs",
          link: "font-base uppercase p-16 m-0 ",
          button: "font-base uppercase font-bold p-x-32 p-y-16 d-inline-block",
          icon: "d-inline-block m-auto"
        },
        color: {
          primary: "color-baby-powder",
          secondary: "color-graphite",
          accent: "color-green-accent-4",
          highlight: "color-white-fade-1"
        },
        background: {
          primary: "bg-dark-powder",
          secondary: "bg-grey-darken-4",
          accent: "bg-green-accent-4",
          highlight: "bg-white-fade-1"
        }
      };
    }
  }
});
