let city = "santodomingo";

exports.routes = [
  {
    path: "/" + city + "",
    name: city,
    component: () => import(/* webpackChunkName: "rooms" */ "@/views/rooms/" + city + "/Exterior.vue"),
    meta: {
      type: "room",
      city: city,
      scene: "exterior"
    }
  },

  {
    path: "/" + city + "/lobby",
    name: city + "-lobby",
    component: () => import(/* webpackChunkName: "rooms" */ "@/views/rooms/" + city + "/Lobby.vue"),
    meta: {
      type: "room",
      city: city,
      scene: "lobby"
    }
  },

  {
    path: "/" + city + "/conferencias",
    name: city + "-conferencias",
    component: () => import(/* webpackChunkName: "rooms" */ "@/views/rooms/" + city + "/Conferencias.vue"),
    meta: {
      type: "room",
      city: city,
      scene: "conferencias"
    }
  },

  {
    path: "/" + city + "/auditorio-:number",
    name: city + "-auditorios",
    component: () => import(/* webpackChunkName: "rooms" */ "@/views/rooms/" + city + "/Auditorios.vue"),
    meta: {
      type: "auditorium",
      city: city,
      scene: "auditorio"
    }
  },

  {
    path: "/" + city + "/exhibicion",
    name: city + "-exhibicion",
    component: () => import(/* webpackChunkName: "rooms" */ "@/views/rooms/" + city + "/Exhibicion.vue"),
    meta: {
      type: "room",
      city: city,
      scene: "exhibicion"
    }
  }
];
