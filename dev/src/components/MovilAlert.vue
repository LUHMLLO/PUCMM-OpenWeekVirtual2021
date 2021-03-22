<template>
  <div class="d-none xs:d-flex p-fixed inset h-100 w-100 z-index-11 justify-center content-center items-center color-baby-powder">
    <div class="image-wrapper image-background w-100 h-100 image-blur-12 image-overlay-6">
      <img src="http://openweek2021.wh100.pucmm.edu.do/wp-content/uploads/2021/03/banner-1.png" alt="banner" />
    </div>
    <div class="container m-auto text-center p-relative">
      <div class="width-200 m-auto">
        <div class="image-wrapper">
          <img src="@/assets/Marca/pucmm_icon.png" alt="icon" />
        </div>
      </div>
      <h1 class="font-4xl xs:font-2xl font-sans">OPEN WEEK VIRTUAL no puede ser visualizado de manera vertical</h1>
      <h2 class="font-2xl xs:font-xl font-sans">Porfavor rota tu dispositivo</h2>
      <button
        @click="dismissMovilAlert"
        class="mt-32 p-x-32 p-y-16 uppercase font-bold font-sm border border-solid border-white-fade-8 depth-1-grey-darken-4 bg-transparent color-baby-powder"
      >
        Entiendo, lo tomare en cuenta
      </button>
    </div>
  </div>
</template>
