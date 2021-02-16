<template>
    <div id="navbar" class="navbar p-y-10 depth-6-grey-lighten-2" :class="[theme.secondary_background]">
        <div class="container">
            <div class="navbar-content">

                <div class="navbar-section">
                    <router-link to="/" class="width-90 overflow-hidden">
                        <div class="image-wrapper">
                            <img src="@/assets/brand/logo.png" alt="logo">
                        </div>
                    </router-link>
                    
                    <NavbarLinks class="pl-25 sm:d-none" v-if="this.$route.name !== 'Welcome'"/>

                </div>


                <div class="navbar-section">
                    <i class="uil uil-apps d-none sm:d-block"></i>
                    <div class="d-flex align-center sm:d-none">
                        <router-link to="/" class="p-x-5 d-inline-flex text-center align-center">
                            <small class="font-xs font-bold uppercase">Contacto</small>
                        </router-link>
                        <router-link to="/" class="pl-5 d-inline-flex text-center align-center">
                            <small class="font-xs font-bold uppercase">Ayuda</small>
                        </router-link>
                        <router-link to="/" class="pl-5 d-inline-flex text-center align-center">
                            <small class="font-xs font-bold uppercase">Mapa de sitio</small>
                        </router-link>
                    </div>
                </div>

            </div>
        </div>
    </div>
</template>

<script>
export default {
    name:'Navbar',
}
</script>
