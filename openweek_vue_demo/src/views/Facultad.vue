<template>
  <div id="facultad">
    <!----------------------------------------------------------------->
    <div class="w-100 p-relative overflow-hidden">
      <div class="vw:w-1000 vw:h-420 overflow-hidden p-relative">
        <div class="image-background h-100">
          <img src="@/assets/sala_de_facultades_1.png" alt="bg" />
          <div class="p-absolute bg-black w-100 h-100 inset opacity-50"></div>
        </div>

        <div class="vw:w-900 p-absolute inset m-auto d-flex justify-center">
          <div class="row w-100 justify-center m-auto color-baby-powder">
            <div class="vw:w-220 vw:h-120 p-6" v-for="(carrera, index) in 12" :key="index">
              <router-link to="/stand/carrera" class="bg-blue-darken-4 w-100 h-100 depth-1 text-center d-flex content-center justify-center p-8">
                <div class="image-wrapper h-100">
                  <img src="../assets/Nombres de Carreras para Counter P3-06.jpg" alt="carrera" />
                </div>
              </router-link>
            </div>
          </div>
        </div>
      </div>
    </div>
    <!----------------------------------------------------------------->
  </div>
</template>
