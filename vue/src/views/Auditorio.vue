<template>
  <div id="auditorio">
    <!----------------------------------------------------------------->
    <div class="w-100 p-relative overflow-hidden">
      <div class="vw:w-1000 vw:h-420 overflow-hidden p-relative">
        <div class="image-background h-100">
          <img src="@/assets/rooms/auditorio.jpg" alt="bg" />
          <div class="p-absolute bg-black w-100 h-100 inset opacity-50"></div>
        </div>

        <div class="vw:w-50 vw:h-50 p-absolute vw:ml-65 vw:mb-110 bottom d-flex justify-center">
          <div class="image-wrapper">
            <img src="../assets/brand/icon.png" alt="">
          </div>
        </div>

        <div class="vw:w-500 vw:h-200 p-absolute inset m-auto d-flex justify-center bg-black depth-1">
          <iframe
            width="100%"
            height="100%"
            src="https://www.youtube-nocookie.com/embed/myz-UNx8Jlc?controls=1"
            frameborder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowfullscreen
          ></iframe>
        </div>
      </div>
    </div>
    <!----------------------------------------------------------------->
    <section class="p-y-50">
      <div class="container pb-50">
        <h4 class="font-xl m-0">Titulo del streaming</h4>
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
          <a class="width-50 height-50 d-flex justify-center content-center round-6 m-x-8" :class="[theme.background.accent]">
            <i class="uil-share font-xl icon m-auto color-baby-powder"></i>
          </a>
        </div>
      </div>
    </section>
    <!----------------------------------------------------------------->
  </div>
</template>
