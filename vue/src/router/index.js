import Vue from "vue";
import VueRouter from "vue-router";

Vue.use(VueRouter);

const routes = [
  {
    path: "/",
    name: "Home",
    component: () => import(/* webpackChunkName: "home" */ "@/views/Home.vue")
  },
  {
    path: "/exterior/:city",
    name: "Exterior",
    component: () => import(/* webpackChunkName: "exterior" */ "@/views/Exterior.vue")
  },
  {
    path: "/auditorio/:city",
    name: "Auditorio",
    component: () => import(/* webpackChunkName: "auditorio" */ "@/views/Auditorio.vue")
  },
  {
    path: "/facultad/:facultad",
    name: "Facultad",
    component: () => import(/* webpackChunkName: "facultad" */ "@/views/Facultad.vue")
  },
  {
    path: "/stand/:facultad/:carrera",
    name: "Stand",
    component: () => import(/* webpackChunkName: "stand" */ "@/views/Stand.vue")
  }
];

const router = new VueRouter({
  mode: "history",
  base: process.env.BASE_URL,
  routes
});

export default router;
