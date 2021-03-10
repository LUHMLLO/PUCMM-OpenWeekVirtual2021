import Vue from "vue";
import Vuex from "vuex";

import sidebar from "./modules/sidebar";
import settings from "./modules/settings";

Vue.use(Vuex);

export default new Vuex.Store({
  modules: {
    sidebar,
    settings
  }
});
