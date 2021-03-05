import Vue from "vue";
import VueRouter from "vue-router";

Vue.use(VueRouter);

const routes = [
  {
    path: "/",
    alias: "/inicio",
    component: () => import(/* webpackChunkName: "static" */ "@/views/static/landing.vue"),
    meta: {
      name: "landing"
    }
  },
  {
    path: "/inicio/:city",
    component: () => import(/* webpackChunkName: "dynamic_routes" */ "@/views/dynamic/inicio.vue"),
    meta: {
      name: "inicio"
    },
    children: [
      {
        path: "conferencias/",
        component: () => import(/* webpackChunkName: "dynamic_routes" */ "@/views/dynamic/conferencias.vue"),
        meta: {
          name: "conferencias"
        }
      },
      {
        path: "facultades/:facultad",
        component: () => import(/* webpackChunkName: "dynamic_routes" */ "@/views/dynamic/facultades.vue"),
        meta: {
          name: "facultades"
        }
      }
    ]
  },
  {
    path: "/vidaestudiantil",
    component: () => import(/* webpackChunkName: "dynamic_routes" */ "@/views/static/vidaestudiantil.vue"),
    meta: {
      name: "vidaestudiantil"
    }
  },
  {
    path: "/*",
    component: () => import(/* webpackChunkName: "static" */ "@/views/static/err404.vue"),
    meta: {
      name: "err404"
    }
  }
];

const router = new VueRouter({
  mode: "history",
  base: process.env.BASE_URL,
  routes
});

export default router;
