import Vue from 'vue'
import VueRouter from 'vue-router'

Vue.use(VueRouter)

const routes = [
  {
    path: '/',
    name: 'bienvenida',
    component: () => import(/* webpackChunkName: "rooms" */ '@/views/rooms/Bienvenida.vue'),
  },
  {
    path: '/santiago',
    name: 'santiago',
    component: () => import(/* webpackChunkName: "rooms" */ '@/views/rooms/santiago/Exterior.vue'),
    meta:{
      city: 'santiago',
      scene: 'exterior',
      type: 'room',
    }
  },
  {
    path: '/santiago/lobby',
    name: 'santiago-lobby',
    component: () => import(/* webpackChunkName: "rooms" */ '@/views/rooms/santiago/Lobby.vue'),
    meta:{
      city: 'santiago',
      scene: 'lobby',
      type: 'room',
    }
  },
  {
    path: '/santiago/auditorio-1',
    name: 'santiago-auditorio-1',
    component: () => import(/* webpackChunkName: "rooms" */ '@/views/rooms/santiago/Auditorio1.vue'),
    meta:{
      city: 'santiago',
      scene: 'auditorio',
      type: 'room',
    }
  },
  {
    path: '/santiago/auditorio-2',
    name: 'santiago-auditorio-2',
    component: () => import(/* webpackChunkName: "rooms" */ '@/views/rooms/santiago/Auditorio2.vue'),
    meta:{
      city: 'santiago',
      scene: 'auditorio',
      type: 'room',
    }
  },
  {
    path: '/santiago/exhibicion-1',
    name: 'santiago-exhibicion-1',
    component: () => import(/* webpackChunkName: "rooms" */ '@/views/rooms/santiago/Exhibicion1.vue'),
    meta:{
      city: 'santiago',
      scene: 'exhibicion',
      type: 'room',
    }
  },
  {
    path: '/santiago/exhibicion-2',
    name: 'santiago-exhibicion-2',
    component: () => import(/* webpackChunkName: "rooms" */ '@/views/rooms/santiago/Exhibicion2.vue'),
    meta:{
      city: 'santiago',
      scene: 'exhibicion',
      type: 'room',
    }
  },
  {
    path: '/santodomingo',
    name: 'santodomingo',
    component: () => import(/* webpackChunkName: "rooms" */ '@/views/rooms/santodomingo/Exterior.vue'),
    meta:{
      city: 'santodomingo',
      scene: 'exterior',
      type: 'room',
    }
  },
  {
    path: '/santodomingo/lobby',
    name: 'santodomingo-lobby',
    component: () => import(/* webpackChunkName: "rooms" */ '@/views/rooms/santodomingo/Lobby.vue'),
    meta:{
      city: 'santodomingo',
      scene: 'lobby',
      type: 'room',
    }
  },
  {
    path: '/santodomingo/auditorio-1',
    name: 'santodomingo-auditorio-1',
    component: () => import(/* webpackChunkName: "rooms" */ '@/views/rooms/santodomingo/Auditorio1.vue'),
    meta:{
      city: 'santodomingo',
      scene: 'auditorio',
      type: 'room',
    }
  },
  {
    path: '/santodomingo/auditorio-2',
    name: 'santodomingo-auditorio-2',
    component: () => import(/* webpackChunkName: "rooms" */ '@/views/rooms/santodomingo/Auditorio2.vue'),
    meta:{
      city: 'santodomingo',
      scene: 'auditorio',
      type: 'room',
    }
  },
  {
    path: '/santodomingo/exhibicion-1',
    name: 'santodomingo-exhibicion-1',
    component: () => import(/* webpackChunkName: "rooms" */ '@/views/rooms/santodomingo/Exhibicion1.vue'),
    meta:{
      city: 'santodomingo',
      scene: 'exhibicion1',
      type: 'room',
    }
  },
  {
    path: '/santodomingo/exhibicion-2',
    name: 'santodomingo-exhibicion-2',
    component: () => import(/* webpackChunkName: "rooms" */ '@/views/rooms/santodomingo/Exhibicion2.vue'),
    meta:{
      city: 'santodomingo',
      scene: 'exhibicion2',
      type: 'room',
    }
  },


  {
    path: '/stand/G3A',
    name: 'G3A',
    alias: ['/santiago/stand/G3A','/santodomingo/stand/G3A'],
    component: () => import(/* webpackChunkName: "stands" */ '@/views/stands/G3A.vue'),
    meta:{
      scene: 'G3A',
      type: 'stand',
    }
  },
  {
    path: '/stand/G3B',
    name: 'G3B',
    alias: ['/santiago/stand/G3B','/santodomingo/stand/G3B'],
    component: () => import(/* webpackChunkName: "stands" */ '@/views/stands/G3B.vue'),
    meta:{
      scene: 'G3B',
      type: 'stand',
    }
  },
  {
    path: '/stand/G4A',
    name: 'G4A',
    alias: ['/santiago/stand/G4A','/santodomingo/stand/G4A'],
    component: () => import(/* webpackChunkName: "stands" */ '@/views/stands/G4A.vue'),
    meta:{
      scene: 'G4A',
      type: 'stand',
    }
  },
  {
    path: '/stand/G4B',
    name: 'G4B',
    alias: ['/santiago/stand/G4B','/santodomingo/stand/G4B'],
    component: () => import(/* webpackChunkName: "stands" */ '@/views/stands/G4B.vue'),
    meta:{
      scene: 'G4B',
      type: 'stand',
    }
  },
  {
    path: '/stand/G5A',
    name: 'G5A',
    alias: ['/santiago/stand/G5A','/santodomingo/stand/G5A'],
    component: () => import(/* webpackChunkName: "stands" */ '@/views/stands/G5A.vue'),
    meta:{
      scene: 'G5A',
      type: 'stand',
    }
  },
  {
    path: '/stand/G5B',
    name: 'G5B',
    alias: ['/santiago/stand/G5B','/santodomingo/stand/G5B'],
    component: () => import(/* webpackChunkName: "stands" */ '@/views/stands/G5B.vue'),
    meta:{
      scene: 'G5B',
      type: 'stand',
    }
  },


  
  {
    path: '/*',
    name: 'err404',
    component: () => import(/* webpackChunkName: "rooms" */ '@/views/rooms/err404.vue'),
    meta:{
      scene: 'err404',
    }
  },
]

const router = new VueRouter({
  mode: 'history',
  base: process.env.BASE_URL,
  routes
})

export default router
