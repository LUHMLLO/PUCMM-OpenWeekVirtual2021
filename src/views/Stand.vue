<template>
  <div id="stand">
    <!----------------------------------------------------------------->
    <div class="w-100 p-relative overflow-hidden">
      <div class="vw:w-1000 vw:h-420 overflow-hidden p-relative">
        <div class="image-background">
          <img src="@/assets/stands/3-Stand.jpg" alt="bg" />
          <div class="p-absolute bg-black w-100 h-100 inset opacity-0"></div>
        </div>

        <div class="vw:w-190 vw:h-110 p-absolute top left vw:mt-155 vw:ml-460 d-flex justify-center bg-black depth-1">
          <iframe
            width="100%"
            height="100%"
            src="https://www.youtube-nocookie.com/embed/myz-UNx8Jlc?controls=0"
            frameborder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowfullscreen
          ></iframe>
        </div>

        <div class="vw:w-244 vw:h-66 p-absolute bottom right vw:mb-20 vw:mr-105">
          <div class="image-wrapper h-100">
            <img :src="require('@/assets/nombres_de_carreras/' + this.$route.params.name.replace(/[, ]+/g, '').toLowerCase() + '.jpg')" />
          </div>
        </div>

        <div class="vw:w-126 vw:h-300 p-absolute bottom left vw:mb-10 vw:ml-120">
          <div class="image-wrapper h-100">
            <img src="@/assets/solicitainfo_stand.jpg" alt="stan" />
          </div>
        </div>

        <div class="vw:w-60 vw:h-125 p-absolute top right vw:mt-155 vw:mr-208">
          <div class="image-wrapper h-100">
            <img src="@/assets/solicitainfo_stand.jpg" alt="stand" />
          </div>
        </div>
      </div>
    </div>
    <!----------------------------------------------------------------->
    <section class="p-y-50">
      <div class="container pb-50">
        <h5 class="font-lg m-0">Stand de {{ this.$route.params.name }}</h5>
        <p class="font-base m-y-16">
          Descripcion.... Lorem ipsum dolor, sit amet consectetur adipisicing elit. Totam ullam nemo aliquam quis cupiditate eius deleniti dolores ea doloremque id, facere minus perferendis. Quisquam
          sint ducimus, quae qui accusamus animi?
        </p>
        <div class="row offset-x-6">
          <a href="https://sway.office.com/34Q7D9NqBpvtoDPa?ref=Link" class="width-50 height-50 bg-blue-darken-4 d-flex justify-center content-center round-6 m-x-8">
            <i class="uil-calendar-alt font-xl icon m-auto color-baby-powder"></i>
          </a>
          <a href="https://www.pucmm.edu.do/salud/nutricion-dietetica" class="width-50 height-50 bg-blue-darken-4 d-flex justify-center content-center round-6 m-x-8">
            <i class="uil-globe font-xl icon m-auto color-baby-powder"></i>
          </a>
          <a href="https://www.facebook.com/pucmm/" class="width-50 height-50 bg-blue-darken-4 d-flex justify-center content-center round-6 m-x-8">
            <i class="uil-facebook font-xl icon m-auto color-baby-powder"></i>
          </a>
          <a href="https://www.instagram.com/pucmm" class="width-50 height-50 bg-blue-darken-4 d-flex justify-center content-center round-6 m-x-8">
            <i class="uil-instagram font-xl icon m-auto color-baby-powder"></i>
          </a>
        </div>
      </div>
    </section>
    <!----------------------------------------------------------------->
  </div>
</template>
