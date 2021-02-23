import Vue from 'vue'
Vue.mixin({
    components:{
        Navbar:()=>import('@/components/Navbar'),
        Footer:()=>import('@/components/Footer'),
        NavigationBottom:()=>import('@/components/Navigation_Bottom'),
    }
})
Vue.mixin({
    components:{
        SiteRoutes:()=>import('@/components/SiteRoutes'),
        StandControls:()=>import('@/components/Stand-Controls'),
    }
})
