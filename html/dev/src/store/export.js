import Vue from "vue";
import { mapGetters } from "vuex";
Vue.mixin({
  computed: {
    ...mapGetters({
      sidebarState: "get_sidebarState",
      themeState: "get_themeState"
    })
  },
  methods: {
    toggleSidebar() {
      this.$store.dispatch("toggleSidebar");
    },
    closeSidebar() {
      if (this.sidebarState == true) {
        this.$store.dispatch("toggleSidebar");
      }
    },
    toggleTheme() {
      this.$store.dispatch("toggle_Theme");
    }
  }
});
