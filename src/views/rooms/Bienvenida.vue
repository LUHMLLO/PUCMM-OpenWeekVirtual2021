<template>
    <div id="bienvenida">
        <Navbar/>

        <div class="cover overflow-hidden">
            <div class="image-wrapper image-background image-blur-12 image-overlay-1">
                <img src="../../assets/welcome/dan-gold-tIHb8sIvWPk-unsplash.jpg" alt="demoheadre">
            </div>

            <div class="section bg-white-fade-1">
                <div class="container">
                    <h1 class="title-1 text-uppercase color-baby-powder">Exhibicion</h1>
                    <h1 class="text-uppercase color-baby-powder">expo pucmm</h1>
                </div>
            </div>
        </div>

        <section class="padding-y-15 bg-grey-lighten-3">
            <div class="container">
                <NavbarLinks/>
            </div>
        </section>

        <section class="section">
            <div class="container">
                <div class="row row-adjust">
                    <router-link to="/santiago" class="col-6 sm:col-12">
                        <div class="bg-amber bg-blue-darken-2-hover color-baby-powder">
                            <div class="image-wrapper padding-25">
                                <img src="https://www.pucmm.edu.do/somos/campus_csti/campus-PUCMM-Santiago-0038.jpg" alt="">
                            </div>
                            <div class="padding-x-25 padding-bottom-25">
                                <h6>CENTRO MULTI USOS</h6>
                                <small>CAMPUS SANTIAGO</small>
                            </div>
                        </div>
                    </router-link>
                    <router-link to="/santodomingo" class="col-6 sm:col-12">
                        <div class="bg-amber bg-blue-darken-2-hover color-baby-powder">
                            <div class="image-wrapper padding-25">
                                <img src="http://medicina.pucmm.edu.do/wp-content/themes/Medicina%20Pucmm/img/campus/santodomingo.jpg" alt="">
                            </div>
                            <div class="padding-x-25 padding-bottom-25">
                                <h6>EDIFICIO PRINCIPAL</h6>
                                <small>CAMPUS SANTO DOMINGO</small>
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
    name:'Bienvenida',
}
</script>