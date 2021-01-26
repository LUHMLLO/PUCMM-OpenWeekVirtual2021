<template>
    <div :id="'room-'+this.$route.meta.scene">

        <Navbar/>

        <div class="wh-50 vw-100">
            <div class="image-wrapper image-background">
                <img :src="imagePath" :alt="'room-'+this.$route.meta.scene">
            </div>      

            <slot/>
        </div>

        <Footer/>
        
    </div>
</template>

<script>
export default {
    name:'RoomsLayout',
    computed:{
        
        imagePath: function () {
            return require('@/assets/rooms/'+this.$route.meta.city+'/'+this.$route.meta.scene+'.png')
        }
    }
}
</script>
