import Vue from "vue";
import App from "./App.vue";
import "./registerServiceWorker";
import router from "./router";
import store from "./store";
import "./store/export";
import "./theme";
import axios from "axios";

Vue.prototype.$axios = axios;

Vue.config.productionTip = false;

const app = new Vue({
  data: { loading: false },
  router,
  store,
  render: h => h(App)
}).$mount("#app");

router.beforeEach((to, from, next) => {
  store.dispatch("set_theme");
  app.loading = true;
  next();
});

router.afterEach(() => {
  store.dispatch("set_theme");
  app.$nextTick(function() {
    setTimeout(function() {
      app.loading = false;
    }, 700);
  });
});
