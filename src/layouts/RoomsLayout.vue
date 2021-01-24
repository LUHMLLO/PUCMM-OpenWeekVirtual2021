<template>
    <div :id="'room-'+this.$route.meta.scene">

        <Navbar/>

        <div class="vh-100">
            <div class="image-wrapper image-background">
                <img :src="imagePath" :alt="'room-'+this.$route.meta.scene"  style="object-fit: fill !important;">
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
            return require('@/assets/rooms/'+this.$route.meta.city+'/'+this.$route.meta.scene+'.jpg')
        }
    }
}
</script>
