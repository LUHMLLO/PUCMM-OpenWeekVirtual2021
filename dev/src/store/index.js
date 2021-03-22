import Vue from "vue";
import Vuex from "vuex";

import sidebar from "./modules/sidebar";
import theme from "./modules/theme";
import movilalert from "./modules/movilAlert";

Vue.use(Vuex);

export default new Vuex.Store({
  modules: {
    sidebar,
    theme,
    movilalert
  }
});
