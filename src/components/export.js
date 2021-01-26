import Vue from 'vue'
Vue.mixin({
    components:{
        Navbar:()=>import('@/components/Navbar'),
        Footer:()=>import('@/components/Footer'),
    }
})
Vue.mixin({
    components:{
        NavbarLinks:()=>import('@/components/widgets/Navbar-Links'),
        StandControls:()=>import('@/components/widgets/Stand-Controls'),
    }
})