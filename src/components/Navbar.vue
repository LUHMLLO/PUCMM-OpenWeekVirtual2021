<template>
    <div id="navbar" class="navbar padding-y-10 bg-grey-lighten-3">
        <div class="container">
            <div class="navbar-content">

                <div class="navbar-section">
                    <div class="image-wrapper vw-8 md:vw-10 sm:vw-12 xs:vw-14 h-100">
                        <img src="@/assets/brand/logo.png" alt="logo">
                    </div>
                    
                    <NavbarLinks class="padding-left-25 sm:d-none" v-if="this.$route.name !== 'bienvenida'"/>

                </div>


                <div class="navbar-section">
                    <i class="uil uil-apps d-none sm:d-block"></i>
                    <div class="navbar-links sm:d-none">
                        <router-link to="/" class="padding-x-5 color-blue-darken-2-hover">
                            <small class="font-size-8 font-bolder text-uppercase">Contacto</small>
                        </router-link>
                        <router-link to="/" class="padding-left-5 color-blue-darken-2-hover">
                            <small class="font-size-8 font-bolder text-uppercase">Ayuda</small>
                        </router-link>
                        <router-link to="/" class="padding-left-5 color-blue-darken-2-hover">
                            <small class="font-size-8 font-bolder text-uppercase">Mapa de sitio</small>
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