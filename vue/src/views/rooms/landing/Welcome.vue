<template>
  <div id="Welcome">
    <section class="d-flex content-center justify-center flex-column p-relative overflow-hidden" :class="theme.accent_background">
      <Navbar />
      <div class="image-wrapper image-background image-blur-12">
        <img src="@/assets/landing/dan-gold-tIHb8sIvWPk-unsplash.jpg" alt="" />
      </div>
      <div class="container m-auto p-relative pb-50" :class="[theme.secondary_color]">
        <h1 class="font-4xl mb-5">PUCMM</h1>
        <h1 class="font-4xl m-y-0">OPEN WEEK</h1>
        <h2 class="color-blue-darken-4">2021</h2>
      </div>
    </section>

    <section class="p-y-50">
      <div class="container">
        <div class="row offset-x-16">
          <router-link to="/santiago" class="col-6 sm:col-12">
            <div :class="[theme.primary_color]">
              <div class="image-wrapper height-500">
                <img src="@/assets/rooms/santiago/edificio.png" alt="" />
              </div>
              <div class="pt-16">
                <h6 class="font-base m-y-0">CENTRO MULTIUSOS</h6>
                <small class="font-sm">CAMPUS SANTIAGO</small>
              </div>
            </div>
          </router-link>
          <router-link to="/santodomingo" class="col-6 sm:col-12">
            <div :class="[theme.primary_color]">
              <div class="image-wrapper height-500">
                <img src="@/assets/rooms/santodomingo/edificio.png" alt="" />
              </div>
              <div class="pt-16">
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
