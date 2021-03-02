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
    path: "/" + city + "/conferencias",
    component: () => import(/* webpackChunkName: "rooms" */ "@/views/rooms/" + city + "/Conferencias.vue"),
    meta: {
      name: "conferencias",
      type: "room",
      city: city,
      scene: "conferencias",
      isOnMenu: true,
      switchable: true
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
      switchable: true
    }
  },

  {
    path: "/" + city + "/facultades",
    component: () => import(/* webpackChunkName: "rooms" */ "@/views/rooms/" + city + "/Facultades.vue"),
    meta: {
      name: "facultades",
      type: "room",
      city: city,
      scene: "facultades",
      isOnMenu: true,
      switchable: true
    }
  }
];
