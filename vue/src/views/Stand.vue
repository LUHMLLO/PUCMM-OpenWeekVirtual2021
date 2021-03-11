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
  </div>
</template>
