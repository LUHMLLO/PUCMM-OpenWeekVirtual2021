<template>
  <div id="auditorio">
    <!----------------------------------------------------------------->
    <div class="w-100 p-relative overflow-hidden">
      <div class="vw:w-1000 vw:h-420 overflow-hidden p-relative">
        <div class="image-background h-100">
          <keep-alive>
            <img src="@/assets/Salas/Auditorios/santiago4.png" alt="bg" />
          </keep-alive>
          <div class="p-absolute bg-black w-100 h-100 inset opacity-50"></div>
        </div>

        <div class="vw:w-50 vw:h-50 p-absolute vw:ml-65 vw:mb-110 bottom d-flex justify-center">
          <div class="image-wrapper">
            <img src="@/assets/Marca/pucmm_icon.png" alt="" />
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
  </div>
</template>
