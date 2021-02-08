import Vue from "vue";

Vue.mixin({
  data() {
    return {
      theme: {
        primary_color: "color-graphite",
        primary_background: "bg-baby-powder",
        
        secondary_color: "color-baby-powder",
        secondary_background: "bg-grey-lighten-3",

        radius: "round-2",
        accent_color: "color-amber",
        accent_background: "bg-amber",

        highlight_color: "color-white-fade-5",
        highlight_background: "bg-white-fade-5",
        primary_button:"p-x-10 p-y-10 border-none uppercase font-xs font-medium m-y-15 cursor-pointer text-center",
        secondary_button:"p-x-10 p-y-10 border-none outline uppercase font-xs font-medium m-y-15 cursor-pointer text-center bg-transparent",
        blockquote: "border-l border-white-fade-5 m-0 pl-15 font-sm m-y-15",
        links:"p-x-5 font-xs uppercase font-medium justify-center align-center text-center cursor-pointer",
      },
    };
  },
});
