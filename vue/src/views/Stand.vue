<template>
  <div id="stand">
    <!----------------------------------------------------------------->
    <div class="w-100 p-relative overflow-hidden">
      <div class="vw:w-1000 vw:h-420 overflow-hidden p-relative">
        <div class="image-background">
          <img src="@/assets/stands/expocibao/stand.jpg" alt="bg" />
          <img src="@/assets/stands/expocibao/furniture.png" alt="bg" />
          <img src="@/assets/stands/expocibao/color.png" alt="bg" />
          <img src="@/assets/stands/expocibao/light.png" alt="bg" class="opacity-50" />
          <img src="@/assets/stands/expocibao/shadow.png" alt="bg" class="opacity-25" />
        </div>

        <div class="vw:w-190 vw:h-110 p-absolute top left vw:mt-180 vw:ml-450 d-flex justify-center bg-black depth-1">
          <iframe
            width="100%"
            height="100%"
            src="https://www.youtube-nocookie.com/embed/myz-UNx8Jlc?controls=0"
            frameborder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowfullscreen
          ></iframe>
        </div>

        <div class="vw:w-300 vw:h-52 p-absolute top left vw:mt-57 vw:ml-200">
          <div class="w-100 h-100 overflow-hidden">
            <img
              :src="require('@/assets/carreras/' + $route.params.facultad + '/' + $route.params.carrera + '.jpg')"
              alt="stan"
              class="w-100 h-100"
            />
          </div>
        </div>

        <div class="vw:w-79 vw:h-78 p-absolute bottom left vw:mb-41 vw:ml-255">
          <div class="w-100 h-100 overflow-hidden">
            <img src="@/assets/extras/solicitainfo_stand.jpg" alt="stan" class="w-100 h-100" />
          </div>
        </div>

        <div class="vw:w-126 vw:h-250 p-absolute bottom left vw:mb-35 vw:ml-35">
          <div class="w-100 h-100 overflow-hidden vw:pt-15 vw:pb-15 vw:pl-15 vw:pr-15">
            <img src="@/assets/extras/solicitainfo_stand.jpg" alt="stan" class="w-100 h-100" />
          </div>
        </div>

        <div class="vw:w-126 vw:h-250 p-absolute bottom right vw:mb-35 vw:mr-85">
          <div class="w-100 h-100 overflow-hidden vw:pt-15 vw:pb-15 vw:pl-15 vw:pr-15">
            <img src="@/assets/extras/solicitainfo_stand.jpg" alt="stan" class="w-100 h-100" />
          </div>
        </div>
      </div>
    </div>
    <!----------------------------------------------------------------->
    <section class="p-y-50">
      <div class="container pb-50">
        <h5 class="font-lg m-0">Stand de {{ this.$route.params.carrera }}</h5>
        <p class="font-base m-y-16">
          Descripcion.... Lorem ipsum dolor, sit amet consectetur adipisicing elit. Totam ullam nemo aliquam quis cupiditate eius deleniti dolores ea
          doloremque id, facere minus perferendis. Quisquam sint ducimus, quae qui accusamus animi?
        </p>
        <div class="row offset-x-6">
          <a
            href="https://sway.office.com/34Q7D9NqBpvtoDPa?ref=Link"
            class="width-50 height-50 d-flex justify-center content-center round-6 m-x-8"
            :class="[theme.background.accent]"
          >
            <i class="uil-calendar-alt font-xl icon m-auto color-baby-powder"></i>
          </a>
          <a
            href="https://www.pucmm.edu.do/salud/nutricion-dietetica"
            class="width-50 height-50 d-flex justify-center content-center round-6 m-x-8"
            :class="[theme.background.accent]"
          >
            <i class="uil-globe font-xl icon m-auto color-baby-powder"></i>
          </a>
          <a
            href="https://www.facebook.com/pucmm/"
            class="width-50 height-50 d-flex justify-center content-center round-6 m-x-8"
            :class="[theme.background.accent]"
          >
            <i class="uil-facebook font-xl icon m-auto color-baby-powder"></i>
          </a>
          <a
            href="https://www.instagram.com/pucmm"
            class="width-50 height-50 d-flex justify-center content-center round-6 m-x-8"
            :class="[theme.background.accent]"
          >
            <i class="uil-instagram font-xl icon m-auto color-baby-powder"></i>
          </a>
        </div>
      </div>
    </section>
    <!----------------------------------------------------------------->
  </div>
</template>
