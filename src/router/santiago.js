let city = 'santiago'
let type = 'room'

exports.routes = [


    {
        path: '/'+city+'',
        name: city,
        component: () => import( /* webpackChunkName: "rooms" */ '@/views/rooms/'+city+'/Exterior.vue'),
        meta: {
            type: type,
            city: city,
            scene: 'exterior',
        },
    },


    {
        path: '/'+city+'/lobby',
        alias: '/lobby',
        name: 'lobby',
        component: () => import( /* webpackChunkName: "rooms" */ '@/views/rooms/'+city+'/Lobby.vue'),
        meta: {
            type: type,
            city: city,
            scene: 'lobby',
        },
    },


    {
        path: '/'+city+'/conferencias',
        alias: '/conferencias',
        name: 'conferencias',
        component: () => import( /* webpackChunkName: "rooms" */ '@/views/rooms/'+city+'/Conferencias.vue'),
        meta: {
            type: type,
            city: city,
            scene: 'lobby',
        },
    },


    {
        path: '/'+city+'/eventos', 
        alias: '/eventos',       
        name: 'eventos',
        component: () => import( /* webpackChunkName: "rooms" */ '@/views/rooms/'+city+'/Eventos.vue'),
        meta: {
            type: type,
            city: city,
            scene: 'lobby',
        },
    },


    {
        path: '/'+city+'/facultades',  
        alias: '/facultades',             
        name: 'facultades',
        component: () => import( /* webpackChunkName: "rooms" */ '@/views/rooms/'+city+'/Facultades.vue'),
        meta: {
            type: type,
            city: city,
            scene: 'lobby',
        },
    },


    {
        path: '/'+city+'/stand/:variable', 
        alias: '/stand/:variable',           
        name: 'stand',
        component: () => import( /* webpackChunkName: "rooms" */ '@/views/rooms/'+city+'/Stand.vue'),
        meta: {
            type: 'stand',
            city: city,
            scene: 'stand',
        },
    },


]