<template>
    <div id="Welcome">
        <Navbar/>

        <div class="vh:h-500 overflow-hidden p-relative">
            <div class="image-wrapper sm:p-absolute top left sm:w-100 sm:h-100">
                <img src="../../assets/welcome/demoheader2.png" alt="demoheadre">
            </div>
        </div>

        <section class="p-y-15" :class="[theme.secondary_background]">
            <div class="container">
                <NavbarLinks/>
            </div>
        </section>

        <section class="p-y-50">
            <div class="container">
                <div class="row offset-x-15">
                    <router-link to="/santiago" class="col-6 sm:col-12">
                        <div :class="[theme.accent_background,theme.secondary_color]">
                            <div class="image-wrapper p-25">
                                <img src="@/assets/welcome/campus-PUCMM-Santiago-0038.jpg" alt="">
                            </div>
                            <div class="p-x-25 pb-25">
                                <h6 class="font-sm mb-0">CENTRO MULTI USOS</h6>
                                <small class="font-xs">CAMPUS SANTIAGO</small>
                            </div>
                        </div>
                    </router-link>
                    <router-link to="/santodomingo" class="col-6 sm:col-12">
                        <div :class="[theme.accent_background,theme.secondary_color]">
                            <div class="image-wrapper p-25">
                                <img src="@/assets/welcome/santodomingo.jpg" alt="">
                            </div>
                            <div class="p-x-25 pb-25">
                                <h6 class="font-sm mb-0">EDIFICIO PRINCIPAL</h6>
                                <small class="font-xs">CAMPUS SANTO DOMINGO</small>
                            </div>
                        </div>
                    </router-link>
                </div>
            </div>
        </section>

        <Footer/>
    </div>
</template>

<script>
export default {
    name:'Welcome',
}
</script>