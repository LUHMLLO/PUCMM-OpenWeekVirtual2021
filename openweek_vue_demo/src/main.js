import Vue from "vue";
import App from "./App.vue";
import "./registerServiceWorker";
import router from "./router";
import store from "./store";

Vue.config.productionTip = false;

const app = new Vue({
  data: { loading: false },
  router,
  store,
  render: h => h(App)
}).$mount("#app");

router.beforeEach((to, from, next) => {
  app.loading = true;

  var imgs = document.images,
    len = imgs.length,
    counter = 0;

  [].forEach.call(imgs, function(img) {
    if (img.complete) incrementCounter();
    else img.addEventListener("load", incrementCounter, false);
  });

  function incrementCounter() {
    counter++;
    if (counter === len) {
      console.log("All images loaded!");
      app.loading = false;
    }
  }

  next();
});
