<template>
  <div>
    <!----------------------------------------------------------------->
    <Navbar />
    <router-view></router-view>
    <!----------------------------------------------------------------->
    <div class="w-100" v-if="this.$route.meta.name == 'inicio'">
      <!----------------------------------------------------------------->
      <section class="p-y-50 height-400">
        <div class="image-background">
          <img src="@/assets/landing/background.png" alt="" />
        </div>
      </section>
      <!----------------------------------------------------------------->
      <section class="p-y-50">
        <div class="container">
          <div class="col-12 text-center">
            <h2 :class="[theme.font.title]">Carreras en el Campus de Santiago</h2>
          </div>
          <div class="row offset-x-16 flex-grow-1 justify-center flex-nowrap">
            <div class="d-inline-flex justify-center border-black-fade-3 border-r border-l p-x-16 pb-16" v-for="(oferta, index) in ofertaAcademica" :key="index">
              <a href="#" class="m-auto text-center d-flex items-center" :class="[theme.font.link]" v-html="oferta.title" />
            </div>
          </div>
        </div>
      </section>
      <!----------------------------------------------------------------->
      <section class="pb-50 mb-50">
        <div class="container">
          <div class="row offset-x-16">
            <div :class="[theme.color.secondary, theme.height.tile]" class="col-4 d-inline-flex justify-end flex-column" v-for="(oferta, index) in ofertaAcademica" :key="index + 100">
              <div class="image-background image-overlay-6">
                <img src="@/assets/landing/background.png" alt="" />
              </div>
              <h2 :class="[theme.font.subtitle, theme.color.secondary]">Arquitectura</h2>
              <a href="#">
                <i class="uil-corner-down-right-alt" :class="[theme.font.icon, theme.font.title]" />
              </a>
            </div>
          </div>
        </div>
      </section>
      <!----------------------------------------------------------------->
    </div>
    <!----------------------------------------------------------------->
    <Footer />
    <!----------------------------------------------------------------->
  </div>
</template>

<script>
export default {
  data() {
    return {
      ofertaAcademica: [
        { title: "Ver Todo" },
        { title: "Ciencias Económicas<br/>y Administrativas" },
        { title: "Ciencias Sociales,<br/>Humanidades y Artes" },
        { title: "Ciencias<br/>e Ingeniería" },
        { title: "Ciencias<br/>de la Salud" }
      ]
    };
  }
};
</script>
