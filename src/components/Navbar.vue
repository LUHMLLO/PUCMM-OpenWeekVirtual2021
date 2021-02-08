<template>
    <div id="navbar" class="navbar p-y-10" :class="[theme.secondary_background]">
        <div class="container">
            <div class="navbar-content">

                <div class="navbar-section">
                    <div class="vw:w-90 vw:h-30 overflow-hidden">
                        <div class="image-wrapper">
                            <img src="@/assets/brand/logo.png" alt="logo">
                        </div>
                    </div>
                    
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