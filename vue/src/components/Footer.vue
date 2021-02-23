<template>
    <div id="footer" :class="[theme.secondary_background]">
        
        <section id="action-footer" class="p-y-10" v-if="this.$route.meta.type === 'stand'">
            <div class="container">
                <StandControls/>
            </div>
        </section>


        <section id="general-footer" class="pb-15" v-if="this.$route.meta.type !== 'stand'">
            <div class="container">
                <div class="row offset-x-15">


                    <div class="col-3 md:col-6 sm:col-6 xs:col-12">
                        <h6 class="font-base mb-15">CAMPUS DE SANTIAGO</h6>
                        <ul>
                            <li class="font-sm">Autopista Duarte Km 1 1/2</li>
                            <li class="font-sm">Santiago, República Dominicana.</li>
                            <li class="font-sm">Tel.: (809) 580-1962</li>
                            <li class="font-sm">Fax: (809) 582-4549</li>
                        </ul>
                    </div>

                    <div class="col-3 md:col-6 sm:col-6 xs:col-12">
                        <h6 class="font-base mb-15">CAMPUS DE SANTO DOMINGO</h6>
                        <ul>
                            <li class="font-sm">Autopista Duarte Km 1 1/2</li>
                            <li class="font-sm">Santiago, República Dominicana.</li>
                            <li class="font-sm">Tel.: (809) 580-1962</li>
                            <li class="font-sm">Fax: (809) 582-4549</li>
                        </ul>
                    </div>

                    <div class="col-3 md:col-6 sm:col-6 xs:col-12">
                        <h6 class="font-base mb-15">CONTACTANOS</h6>
                        <ul>
                            <li class="font-sm">(809) 200 1962</li>
                            <li class="font-sm">info@pucmm.edu.do</li>
                        </ul>
                    </div>

                    <div class="col-3 md:col-6 sm:col-6 xs:col-12">
                        <h6 class="font-base mb-15">SIGUENOS</h6>
                        <div class="w-100">
                            <i class="uil uil-linkedin p-x-5"></i>
                            <i class="uil uil-facebook p-x-5"></i>
                            <i class="uil uil-instagram-alt p-x-5"></i>
                            <i class="uil uil-youtube p-x-5"></i>
                            <i class="uil uil-twitter p-x-5"></i>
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
