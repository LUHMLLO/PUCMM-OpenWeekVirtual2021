import Vue from "vue";
import VueRouter from "vue-router";

Vue.use(VueRouter);

const routes = [
  {
    path: "/",
    component: () => import(/* webpackChunkName: "home" */ "@/views/Home.vue"),
    meta: {
      name: "Home",
      city: "both"
    }
  },
  {
    path: "/santiago/exterior/",
    component: () => import(/* webpackChunkName: "exterior" */ "@/views/Exterior.vue"),
    meta: {
      name: "Exterior",
      city: "santiago"
    }
  },
  {
    path: "/santiago/auditorio/",
    component: () => import(/* webpackChunkName: "auditorio" */ "@/views/Auditorio.vue"),
    meta: {
      name: "Auditorio",
      city: "santiago"
    }
  },
  {
    path: "/santiago/facultad/:facultad",
    component: () => import(/* webpackChunkName: "facultad" */ "@/views/Facultad.vue"),
    meta: {
      name: "Facultad",
      city: "santiago"
    }
  },
  {
    path: "/santiago/tourvirtual/",
    component: () => import(/* webpackChunkName: "auditorio" */ "@/views/Tourvirtual.vue"),
    meta: {
      name: "Tourvirtual",
      city: "santiago"
    }
  },
  {
    path: "/santodomingo/exterior/",
    component: () => import(/* webpackChunkName: "exterior" */ "@/views/Exterior.vue"),
    meta: {
      name: "Exterior",
      city: "santodomingo"
    }
  },
  {
    path: "/santodomingo/auditorio/",
    component: () => import(/* webpackChunkName: "auditorio" */ "@/views/Auditorio.vue"),
    meta: {
      name: "Auditorio",
      city: "santodomingo"
    }
  },
  {
    path: "/santodomingo/facultad/:facultad",
    component: () => import(/* webpackChunkName: "facultad" */ "@/views/Facultad.vue"),
    meta: {
      name: "Facultad",
      city: "santodomingo"
    }
  },
  {
    path: "/santodomingo/tourvirtual/",
    component: () => import(/* webpackChunkName: "auditorio" */ "@/views/Tourvirtual.vue"),
    meta: {
      name: "Tourvirtual",
      city: "santodomingo"
    }
  },
  {
    path: "*",
    component: () => import(/* webpackChunkName: "home" */ "@/views/Home.vue"),
    meta: {
      name: "404",
      city: "both"
    }
  },
];

const router = new VueRouter({
  mode: "history",
  base: process.env.BASE_URL,
  routes
});

export default router;
