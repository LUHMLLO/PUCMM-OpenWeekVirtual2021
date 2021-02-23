let city = "santodomingo";

exports.routes = [
  {
    path: "/" + city + "",
    component: () => import(/* webpackChunkName: "rooms" */ "@/views/rooms/" + city + "/Exterior.vue"),
    meta: {
      name: city,
      type: "room",
      city: city,
      scene: "exterior"
    }
  },

  {
    path: "/" + city + "/lobby",
    component: () => import(/* webpackChunkName: "rooms" */ "@/views/rooms/" + city + "/Lobby.vue"),
    meta: {
      name: "lobby",
      type: "room",
      city: city,
      scene: "lobby",
      isOnMenu: true,
      switchable: true,
    }
  },

  {
    path: "/" + city + "/conferencias",
    component: () => import(/* webpackChunkName: "rooms" */ "@/views/rooms/" + city + "/Conferencias.vue"),
    meta: {
      name: "conferencias",
      type: "room",
      city: city,
      scene: "conferencias",
      isOnMenu: true,
      switchable: true,
    }
  },

  {
    path: "/" + city + "/auditorio-:number",
    component: () => import(/* webpackChunkName: "rooms" */ "@/views/rooms/" + city + "/Auditorios.vue"),
    meta: {
      name: "auditorios",
      type: "auditorium",
      city: city,
      scene: "auditorio",
      switchable: true,
    }
  },

  {
    path: "/" + city + "/exhibicion",
    component: () => import(/* webpackChunkName: "rooms" */ "@/views/rooms/" + city + "/Exhibicion.vue"),
    meta: {
      name: "exhibicion",
      type: "room",
      city: city,
      scene: "exhibicion",
      isOnMenu: true,
      switchable: true,
    }
  }
];
