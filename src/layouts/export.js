import Vue from 'vue'
Vue.mixin({
    components:{
        RoomsLayout:()=>import('@/layouts/RoomsLayout'),
        StandsLayout:()=>import('@/layouts/StandsLayout'),
    }
})