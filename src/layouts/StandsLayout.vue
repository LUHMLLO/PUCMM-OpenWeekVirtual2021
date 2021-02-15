<template>
    <div :id="'stand-'+this.$route.name">

        <Navbar/>

        <div class="vw:h-500 vw:w-1000 p-relative">
            <div class="image-wrapper image-background">
                <img :src="scenePath" :alt="'stand-'+this.$route.name">
            </div>    

            <slot/>   
        </div>

        <Footer/>
        
    </div>
</template>

<script>
export default {
    name:'StandsLayout',
    computed:{        
        scenePath: function () {
            return require('@/assets/stands/'+this.$route.meta.scene+'/stand.jpg')
        },
        deskPath: function () {
            return require('@/assets/stands/'+this.$route.meta.scene+'/desk.png')
        },
        colorPath: function () {
            return require('@/assets/stands/'+this.$route.meta.scene+'/color.png')
        },
        shadowPath: function () {
            return require('@/assets/stands/'+this.$route.meta.scene+'/shadow.png')
        },
        lightPath: function () {
            return require('@/assets/stands/'+this.$route.meta.scene+'/light.png')
        },
        loaded_Stands: function(){
            return this.stands
        }
    },
    data(){
        return{
            huecolor: 'red',
            stands:[],
        }
    },
    async mounted() {
        try {
        const response = await this.$axios.get(
            "https://luxend-strapi.herokuapp.com/stands"
        );
        this.stands = response.data;
        } catch (error) {
        this.error = error;
        }

        console.log(this.stands)
    },
}
</script>

<style scoped>

  .hueMask{
    background: var(--huecolor) !important;
    mask: var(--colorPath);
  }

  #ColorHueDiv{
    background: var(--huecolor) !important;
    mask: url(#hueMask);
    -webkit-mask-box-image: var(--colorPath) !important;
    mask-image: var(--colorPath);
  }


</style>
