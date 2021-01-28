import Vue from 'vue'
import VueRouter from 'vue-router'
Vue.use(VueRouter)

import santiago_routes from './santiago.js'


const routes = []

routes.push(  
  {
    path: '/',
    alias: ['/bienvenida','/cover'],
    name: 'Welcome',
    component: () => import(/* webpackChunkName: "rooms" */ '@/views/rooms/Welcome.vue'),
  },
)
routes.push(  
  {
    path: '/visualizer',
    name: 'Visualizer',
    component: () => import(/* webpackChunkName: "test" */ '@/views/test/Visualizer.vue'),
    meta: {
      type: 'stand'
    }
  },
)

santiago_routes.routes.forEach(route => {
  routes.push(route)
})

routes.push(  
  {
    path: '/*',
    name: 'err404',
    component: () => import(/* webpackChunkName: "rooms" */ '@/views/rooms/err404.vue'),
    meta:{
      scene: 'err404',
    }
  },
)



const router = new VueRouter({
  mode: 'history',
  base: process.env.BASE_URL,
  routes
})

export default router
