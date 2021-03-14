<template>
  <div id="navbar" class="navbar z-index-11 depth-6" :class="[theme.background.navbar, theme.color.primary]">
    <!--------------------------------------------------------->
    <div class="top bottom m-y-auto pl-50 p-absolute d-flex justify-center content-center items-center z-index-11" v-if="this.$route.name != 'Home'">
      <i class="cursor-pointer font-xl d-block uil-arrow-left m-y-auto" :class="[theme.color.primary]" @click.prevent="goBack" />
    </div>
    <!--------------------------------------------------------->
    <div class="navbar-content container p-y-16">
      <div class="navbar-section">
        <!--------------------------------------------------------->
        <router-link to="/" class="d-flex">
          <!--------------------------------------------------------->
          <div class="width-80 m-y-auto ml-0 mr-16">
            <div class="image-wrapper">
              <img src="@/assets/brand/icon.png" alt="logo" />
            </div>
          </div>
          <!--------------------------------------------------------->
          <div class="m-y-auto" :class="[theme.color.primary]">
            <h4 class="font-xl mt-auto mb-0 font-helvetic font-bold">PUCMM</h4>
            <small class="font-xs font-bold mt-0 mb-auto d-block font-helvetic font-bold">Pontificia Universidad Catolica</small>
            <small class="font-xs font-bold m-y-0 d-block font-helvetic font-bold">Madre y Maestra</small>
          </div>
          <!--------------------------------------------------------->
        </router-link>
        <!--------------------------------------------------------->
      </div>
      <div class="navbar-section">
        <!--------------------------------------------------------->
        <Menu :menu="menuItems" />
        <i class="cursor-pointer uil-apps font-xl d-none md:d-block" :class="[theme.color.primary]" @click="toggleSidebar" />
        <!--------------------------------------------------------->
      </div>
    </div>
    <!--------------------------------------------------------->
    <div class="right top bottom m-y-auto pr-50 p-absolute d-flex justify-center content-center items-center z-index-11">
      <i class="cursor-pointer font-xl d-block" :class="[theme.color.primary, this.themeState ? 'uil-moon' : 'uil-sun']" @click="toggleTheme" />
    </div>
    <!--------------------------------------------------------->
  </div>
</template>

<script>
export default {
  props: {
    menuItems: {
      type: Array
    }
  },
  components: {
    Menu: () => import("@/components/NMenu")
  },
  methods: {
    goBack: function() {
      return this.$router.go(-1);
    }
  }
};
</script>
