<template>
    <div id="footer" class="bg-grey-lighten-3">
        
        <section id="action-footer" class="padding-y-10" v-if="this.$route.meta.type === 'stand'">
            <div class="container">
                <StandControls/>
            </div>
        </section>


        <section id="general-footer" class="section" v-if="this.$route.meta.type !== 'stand'">
            <div class="container">
                <div class="row row-adjust">


                    <div class="col-3 md:col-6 sm:col-6 xs:col-12">
                        <h6 class="font-size-10 margin-bottom-15">CAMPUS DE SANTIAGO</h6>
                        <ul>
                            <li class="font-size-8">Autopista Duarte Km 1 1/2</li>
                            <li class="font-size-8">Santiago, República Dominicana.</li>
                            <li class="font-size-8">Tel.: (809) 580-1962</li>
                            <li class="font-size-8">Fax: (809) 582-4549</li>
                        </ul>
                    </div>

                    <div class="col-3 md:col-6 sm:col-6 xs:col-12">
                        <h6 class="font-size-10 margin-bottom-15">CAMPUS DE SANTO DOMINGO</h6>
                        <ul>
                            <li class="font-size-8">Autopista Duarte Km 1 1/2</li>
                            <li class="font-size-8">Santiago, República Dominicana.</li>
                            <li class="font-size-8">Tel.: (809) 580-1962</li>
                            <li class="font-size-8">Fax: (809) 582-4549</li>
                        </ul>
                    </div>

                    <div class="col-3 md:col-6 sm:col-6 xs:col-12">
                        <h6 class="font-size-10 margin-bottom-15">CONTACTANOS</h6>
                        <ul>
                            <li class="font-size-8">(809) 200 1962</li>
                            <li class="font-size-8">info@pucmm.edu.do</li>
                        </ul>
                    </div>

                    <div class="col-3 md:col-6 sm:col-6 xs:col-12">
                        <h6 class="font-size-10 margin-bottom-15">SIGUENOS</h6>
                        <div class="w-100">
                            <i class="uil uil-linkedin padding-x-5"></i>
                            <i class="uil uil-facebook padding-x-5"></i>
                            <i class="uil uil-instagram-alt padding-x-5"></i>
                            <i class="uil uil-youtube padding-x-5"></i>
                            <i class="uil uil-twitter padding-x-5"></i>
                        </div>
                    </div>




                </div>
            </div>
        </section>
    </div>
</template>

<script>
export default {
    name:'Footer',
}
</script>