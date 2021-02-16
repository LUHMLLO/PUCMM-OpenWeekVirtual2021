let city = "santodomingo";
let type = "room";

exports.routes = [
  {
    path: "/" + city + "",
    name: city,
    component: () => import(/* webpackChunkName: "rooms" */ "@/views/rooms/" + city + "/Exterior.vue"),
    meta: {
      type: type,
      city: city,
      scene: "exterior",
    },
  },

  {
    path: "/" + city + "/lobby",
    name: city + "-lobby",
    component: () => import(/* webpackChunkName: "rooms" */ "@/views/rooms/" + city + "/Lobby.vue"),
    meta: {
      type: type,
      city: city,
      scene: "lobby",
    },
  },

  {
    path: "/" + city + "/conferencias",
    name: city + "-conferencias",
    component: () => import(/* webpackChunkName: "rooms" */ "@/views/rooms/" + city + "/Conferencias.vue"),
    meta: {
      type: type,
      city: city,
      scene: "conferencias",
    },
  },

  {
    path: "/" + city + "/exhibicion",
    name: city + "-exhibicion",
    component: () => import(/* webpackChunkName: "rooms" */ "@/views/rooms/" + city + "/Exhibicion.vue"),
    meta: {
      type: type,
      city: city,
      scene: "exhibicion",
    },
  },
];
