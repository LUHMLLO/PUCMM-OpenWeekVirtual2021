import Vue from "vue";
import { mapGetters } from "vuex";
Vue.mixin({
  computed: {
    ...mapGetters({
      sidebarState: "get_sidebarState",
      themeState: "get_themeState",
      movilAlertState: "get_Alert_State"
    })
  },
  methods: {
    toggleSidebar() {
      this.$store.dispatch("toggleSidebar");
    },
    closeSidebar() {
      if (this.movilAlertState == true) {
        this.$store.dispatch("toggleSidebar");
      }
    },
    dismissMovilAlert() {
      if (this.movilAlertState == true) {
        this.$store.dispatch("dissmiss_alert");
      }
    },
    toggleTheme() {
      this.$store.dispatch("toggle_Theme");
    }
  }
});
