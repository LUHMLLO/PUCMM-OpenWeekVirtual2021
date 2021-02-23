<template>
  <div id="Welcome">
    <section class="height-500 d-flex content-center justify-center flex-column p-relative overflow-hidden" :class="theme.accent_background">
      <Navbar />
      <div class="image-wrapper image-background z-index-1 image-blur-12">
        <img src="@/assets/landing/dan-gold-tIHb8sIvWPk-unsplash.jpg" alt="" />
      </div>
      <div class="container m-auto z-index-2" :class="[theme.secondary_color]">
        <h1 class="font-4xl mb-5">PUCMM</h1>
        <h1 class="font-4xl m-y-0">OPEN WEEK</h1>
        <h2 class="color-blue-darken-4">2021</h2>
      </div>
    </section>

    <section class="p-y-50">
      <div class="container">
        <div class="row offset-x-15">
          <router-link to="/santiago" class="col-6 sm:col-12">
            <div :class="[theme.accent_background, theme.secondary_color]">
              <div class="image-wrapper p-25 height-500">
                <img src="@/assets/rooms/santiago/edificio.png" alt="" />
              </div>
              <div class="p-x-25 pb-25">
                <h6 class="font-base m-y-0">CENTRO MULTIUSOS</h6>
                <small class="font-sm">CAMPUS SANTIAGO</small>
              </div>
            </div>
          </router-link>
          <router-link to="/santodomingo" class="col-6 sm:col-12">
            <div :class="[theme.accent_background, theme.secondary_color]">
              <div class="image-wrapper p-25 height-500">
                <img src="@/assets/rooms/santodomingo/edificio.png" alt="" />
              </div>
              <div class="p-x-25 pb-25">
                <h6 class="font-base m-y-0">EDIFICIO PRINCIPAL</h6>
                <small class="font-sm">CAMPUS SANTO DOMINGO</small>
              </div>
            </div>
          </router-link>
        </div>
      </div>
    </section>

    <Footer />
  </div>
</template>

<script>
export default {
  name: "Welcome"
};
</script>
