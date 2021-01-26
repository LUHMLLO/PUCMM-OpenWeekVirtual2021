<template>
    <div id="Welcome">
        <Navbar/>

        <div class="cover vh-40 overflow-hidden">
            <div class="image-wrapper">
                <img src="../../assets/welcome/demoheader2.png" alt="demoheadre">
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
                                <img src="@/assets/welcome/campus-PUCMM-Santiago-0038.jpg" alt="">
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
                                <img src="@/assets/welcome/santodomingo.jpg" alt="">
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
    name:'Welcome',
}
</script>