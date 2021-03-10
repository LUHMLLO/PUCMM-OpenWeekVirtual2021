import Vue from "vue";
import { mapGetters } from "vuex";
Vue.mixin({
  computed: {
    ...mapGetters({
      sidebarState: "get_sidebarState",
      settingsState: "get_settingsState"
    })
  },
  methods: {
    toggleSidebar() {
      this.$store.dispatch("toggleSidebar");
    },
    toggleSettings() {
      this.$store.dispatch("toggleSettings");
    },
    toggleTheme() {
      this.$store.dispatch("toggleTheme");
    }
  }
});
