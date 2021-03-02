<template>
  <div>
    <!----------------------------------------------------------------->
    <section class="p-y-50">
      <div class="image-background">
        <img src="@/assets/landing/background.png" alt="" />
      </div>
      <div class="container">
        <div class="width-300 mb-50">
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
      <div class="container d-flex">
        <div class="row offset-x-16 flex-grow-1 justify-center">
          <div class="col-12 text-center">
            <h2 :class="[theme.font.title]">Oferta academica</h2>
          </div>
          <div class="d-inline-flex justify-center" v-for="(oferta, index) in ofertaAcademica" :key="index">
            <a href="#" class="m-auto text-center d-flex items-center" :class="[theme.font.link]" v-html="oferta.title" />
          </div>
        </div>
      </div>
    </section>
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
