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
        <h3 class="font-2xl uppercase text-center mt-0 font-bold" :class="[theme.color.accent]">Ingresa a tu campus de Interés</h3>
        <div class="row justify-center w-100">
          <!----------------------------------------------------------------->
          <div class="width-320 p-16" v-for="(city, index) in cities" :key="index">
            <!----------------------------------------------------------------->
            <router-link :to="'/exterior/' + city.name.replace(/[, ]+/g, '').toLowerCase()" class="d-flex w-100 h-100 flex-grow-1">
              <!----------------------------------------------------------------->
              <div class="width-64 heihgt-64 m-auto ml-0 overflow-hidden round-7 z-index-8 depth-1-grey-darken-4" :class="[theme.background.accent]">
                <div class="image-wrapper h-100 w-100">
                  <component :is="city.icon" />
                </div>
              </div>
              <!----------------------------------------------------------------->
              <div
                class="m-auto offset-l-24 overflow-hidden height-58 pl-40 round-2 d-flex justify-center items-center flex-grow-1 depth-1-grey-darken-4"
                :class="[theme.background.secondary]"
              >
                <h6 class="font-md font-bold w-100 d-block m-0 whitespace-nowrap flex-grow-1" :class="[theme.color.primary]">
                  Campus de {{ city.name }}
                </h6>
              </div>
              <!----------------------------------------------------------------->
            </router-link>
            <!----------------------------------------------------------------->
          </div>
          <!----------------------------------------------------------------->
        </div>
      </div>
    </section>
    <!----------------------------------------------------------------->
  </div>
</template>

<script>
import santiagoSVG from "@/components/santiago-svg";
import santodomingoSVG from "@/components/santodomingo-svg";
export default {
  data() {
    return {
      cities: [
        {
          icon: santiagoSVG,
          name: "Santiago"
        },
        {
          icon: santodomingoSVG,
          name: "Santo Domingo"
        }
      ]
    };
  }
};
</script>
