import Vue from "vue";
import VueRouter from "vue-router";
Vue.use(VueRouter);

import santiago_routes from "./santiago.js";
import santodomingo_routes from "./santodomingo.js";

const routes = [];

routes.push({
  path: "/",
  name: "Welcome",
  component: () => import(/* webpackChunkName: "rooms" */ "@/views/rooms/landing/Welcome.vue"),
  meta: {
    type: "general",
  },
});
routes.push({
  path: "/visualizer/",
  alias: ['/santiago/visualizer','/santodomingo/visualizer'],
  name: "Visualizer",
  component: () => import(/* webpackChunkName: "test" */ "@/views/test/Visualizer.vue"),
  meta: {
    type: "visualizer",
  },
});
routes.push({
  path: "/stand/:variable",
  component: () => import(/* webpackChunkName: "stands" */ "@/views/stands/Stand.vue"),
  meta: {
    name: "Stand",
    type: "Stand",
  },
});

santiago_routes.routes.forEach((route) => {
  routes.push(route);
});

santodomingo_routes.routes.forEach((route) => {
  routes.push(route);
});

routes.push({
  path: "/*",
  name: "err404",
  component: () => import(/* webpackChunkName: "rooms" */ "@/views/rooms/landing/err404.vue"),
  meta: {
    type: "general",
  },
});

const router = new VueRouter({
  mode: "history",
  base: process.env.BASE_URL,
  routes,
});

export default router;
