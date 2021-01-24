<template>
    <div id="navbar" class="navbar bg-baby-powder p-fixed top left">
        <div class="navbar-content">

            <div class="navbar-section">
                    <button class="border-transparent"  
                            :class="this.$route.name == 'exterior' ? 'd-none':''"   
                            @click="$router.go(-1)"    
                    >
                            atras
                    </button>
            </div>

            <div class="navbar-section d-inline-flex flex-center">
                <div class="image-wrapper vw-5">
                    <img src="@/assets/brand/icon.png" alt="logo">
                </div>
            </div>

            <div class="navbar-section">
                <router-link to="/" class="pointer-event-none user-select-none" :class="this.$route.name == 'exterior' ? 'd-none':''">
                    <button class="border-transparent"><small class="font-size-10">Te encuentras en</small> {{this.$route.name}}</button>
                </router-link>
            </div>

        </div>
    </div>
</template>

<script>
export default {
    name:'Navbar',
}
</script>