let type = "stand";

exports.routes = [
  {
    path: "/stand/:variable",
    alias: "/stand/:variable",
    name: "stand",
    component: () => import(/* webpackChunkName: "rooms" */ "@/views/stands/" + type + "/Stand.vue"),
    meta: {
      type: "stand",
      scene: "stand",
    },
  },
];
