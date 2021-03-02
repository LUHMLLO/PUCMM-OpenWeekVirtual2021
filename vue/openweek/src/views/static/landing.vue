<template>
  <div>
    <!----------------------------------------------------------------->
    <section class="p-y-50">
      <div class="image-background">
        <img src="@/assets/landing/background.png" alt="" />
      </div>
      <div class="container">
        <div class="width-250 mb-50">
          <div class="image-wrapper">
            <img src="@/assets/logos/logo.png" alt="" />
          </div>
        </div>
        <div class="row offset-x-16">
          <div class="col-6">
            <div class="image-wrapper">
              <img src="@/assets/landing/videothumbnail.png" alt="" />
            </div>
          </div>
          <div class="col-6">
            <h2 class="font-italic" :class="[theme.font.subtitle]">No detengas tus metas!</h2>
            <p>
              aqui abra un formulario Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus laboriosam aperiam ratione, delectus ullam sint debitis, fugit eaque praesentium blanditiis
              esse. Laborum impedit reiciendis alias praesentium illo earum ipsa voluptate.
            </p>
          </div>
        </div>
      </div>
    </section>
    <!----------------------------------------------------------------->
    <section class="p-y-50">
      <div class="container">
        <div class="col-12 text-center">
          <h2 :class="[theme.font.title]">explora la plataforma</h2>
        </div>
        <div class="row offset-x-16 flex-grow-1 justify-center flex-nowrap">
          <router-link to="/inicio/santiago" class="col-6 p-0">
            <div :class="[theme.height.tile]">
              <div class="image-wrapper h-100">
                <img src="@/assets/landing/background.png" alt="citybg" />
              </div>
            </div>
            <h3 :class="[theme.font.subtitle, theme.margin.mt]">Campus de Santiago</h3>
          </router-link>
          <router-link to="/inicio/santodomingo" class="col-6 p-0">
            <div :class="[theme.height.tile]">
              <div class="image-wrapper h-100">
                <img src="@/assets/landing/background.png" alt="citybg" />
              </div>
            </div>
            <h3 :class="[theme.font.subtitle, theme.margin.mt]">Campus de SantoDomingo</h3>
          </router-link>
        </div>
      </div>
    </section>
    <!----------------------------------------------------------------->
    <section class="p-y-50">
      <div class="container">
        <div class="col-12 text-center">
          <h2 :class="[theme.font.title]">Oferta academica</h2>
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
