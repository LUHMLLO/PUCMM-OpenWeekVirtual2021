<template>
  <div id="stand">
    <!----------------------------------------------------------------->
    <div class="w-100 p-relative overflow-hidden">
      <div class="vw:w-1000 vw:h-420 overflow-hidden p-relative">
        <div class="image-background">
          <img src="@/assets/stands/expocibao/stand.jpg" alt="bg" />
          <img src="@/assets/stands/expocibao/furniture.png" alt="bg" />
          <img src="@/assets/stands/expocibao/Stand 1.png" alt="bg" class="huerotate" />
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

        <div class="vw:w-80 vw:h-80 p-absolute bottom left vw:mb-42 vw:ml-255">
          <div class="w-100 h-100 overflow-hidden border-white-8 border-solid border-w-3 round-6">
            <img
              :src="require('@/assets/carreras/' + $route.params.facultad + '/' + $route.params.carrera + '/logo.png')"
              alt="stan"
              class="w-100 h-100"
            />
          </div>
        </div>

        <div class="vw:w-126 vw:h-230 p-absolute bottom left vw:mb-40 vw:ml-35">
          <div class="w-100 h-100 overflow-hidden border-white-8 border-solid border-w-2 round-4 depth-1">
            <img
              :src="require('@/assets/carreras/' + $route.params.facultad + '/' + $route.params.carrera + '/banner.png')"
              alt="banner"
              class="w-100 h-100"
            />
          </div>
        </div>

        <div class="vw:w-126 vw:h-230 p-absolute bottom right vw:mb-40 vw:mr-85">
          <div class="w-100 h-100 overflow-hidden border-white-8 border-solid border-w-2 round-4 depth-1">
            <img src="@/assets/carreras/banner-general.jpg" alt="banner" class="w-100 h-100" />
          </div>
        </div>
      </div>
    </div>
    <!----------------------------------------------------------------->
  </div>
</template>

<style scoped>
.saturate {
  filter: saturate(3);
}
.grayscale {
  filter: grayscale(100%);
}
.contrast {
  filter: contrast(80%);
}
.brightness {
  filter: brightness(0.25);
}
.huerotate {
  filter: hue-rotate(340deg);
}
</style>
