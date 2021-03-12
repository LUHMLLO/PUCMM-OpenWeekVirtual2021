<template>
  <div id="home">
    <!----------------------------------------------------------------->
    <header class="w-100 d-block height-350 overflow-hidden">
      <div class="image-wrapper h-100">
        <img src="@/assets/landing/OpenWeekBannerPrincipal.png" alt="banner" />
      </div>
    </header>
    <!----------------------------------------------------------------->
    <section class="p-y-50">
      <div class="container d-flex flex-column pb-50">
        <h3 class="font-2xl uppercase text-center mt-0" :class="[theme.color.primary]">Ingresa a tu campus de Interés</h3>
        <div class="row justify-center flex-grow-1 width-600">
          <!----------------------------------------------------------------->
          <div class="col-6" v-for="(city, index) in cities" :key="index">
            <router-link
              :to="'/exterior/' + city.name.replace(/[, ]+/g, '').toLowerCase()"
              class="d-flex p-16 depth-1-grey-darken-4 w-100 h-100"
              :class="[theme.background.secondary]"
            >
              <div class="width-50 heihgt-50 m-y-auto mr-16 ml-0 p-0 overflow-hidden" :class="[theme.background.accent]" style="border-radius: 50%">
                <div class="image-wrapper h-100 w-100">
                  <img :src="city.icon" alt="icon" class="h-100 w-100" />
                </div>
              </div>

              <h4 class="font-xl m-auto ml-0 d-inline-block" :class="[theme.color.primary]">Campus de {{ city.name }}</h4>
            </router-link>
          </div>
          <!----------------------------------------------------------------->
        </div>
      </div>
    </section>
    <!----------------------------------------------------------------->
  </div>
</template>

<script>
export default {
  data() {
    return {
      cities: [
        {
          icon: require("@/assets/landing/iconos/santiago.png"),
          name: "Santiago"
        },
        {
          icon: require("@/assets/landing/iconos/santodomingo.png"),
          name: "Santo Domingo"
        }
      ]
    };
  }
};
</script>
