<template>
    <div id="Welcome">
        <Navbar/>

        <section class="height-500 bg-amber d-flex content-center justify-center flex-column p-relative overflow-hidden">
            <div class="image-wrapper image-background z-index-1 image-blur-12">
                <img src="@/assets/landing/dan-gold-tIHb8sIvWPk-unsplash.jpg" alt="">
            </div>
            <div class="container m-auto z-index-2" :class="[theme.secondary_color]">
                <h1 class="font-4xl mb-5">PUCMM</h1>
                <h1 class="font-4xl m-y-0">OPEN WEEK</h1>
                <h2 class="color-blue-darken-4">2021</h2>
            </div>
        </section>


        <section class="p-y-50">
            <div class="container">
                <div class="row offset-x-15">
                    <router-link to="/santiago" class="col-6 sm:col-12">
                        <div :class="[theme.accent_background,theme.secondary_color]">
                            <div class="image-wrapper p-25">
                                <img src="@/assets/landing/campus-PUCMM-Santiago-0038.jpg" alt="">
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
                                <img src="@/assets/landing/santodomingo.jpg" alt="">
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
