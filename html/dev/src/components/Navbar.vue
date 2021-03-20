<template>
  <div id="navbar" class="navbar z-index-11 depth-6" :class="[theme.background.navbar, theme.color.primary]">
    <!--------------------------------------------------------->
    <div class="navbar-content container p-y-16">
      <div class="navbar-section">
        <!--------------------------------------------------------->
        <router-link to="/" class="d-flex">
          <!--------------------------------------------------------->
          <div class="width-80 m-y-auto ml-0 mr-16">
            <div class="image-wrapper">
              <keep-alive>
                <img :src="require('@/assets/Marca/pucmm_icon.png')" alt="logo" />
              </keep-alive>
            </div>
          </div>
          <!--------------------------------------------------------->
          <div class="m-y-auto" :class="[theme.color.primary]">
            <h3 class="font-2xl mt-auto mb-0 font-helvetic font-bold">PUCMM</h3>
            <small class="font-xs font-bold mt-0 mb-auto d-block font-helvetic font-bold">Pontificia Universidad Católica</small>
            <small class="font-xs font-bold m-y-0 d-block font-helvetic font-bold">Madre y Maestra</small>
          </div>
          <!--------------------------------------------------------->
        </router-link>
        <!--------------------------------------------------------->
      </div>
      <div class="navbar-section">
        <!--------------------------------------------------------->
        <Menu :menu="menuItems" />
        <i class="cursor-pointer uil-apps font-xl d-none md:d-block pr-24" :class="[theme.color.primary]" @click="toggleSidebar" />
        <i class="cursor-pointer font-xl d-block uil-sitemap pr-24" :class="[theme.color.primary]" @click="changeCity" />
        <i class="cursor-pointer font-xl d-block" :class="[theme.color.primary, this.themeState ? 'uil-moon' : 'uil-sun']" @click="toggleTheme" />
        <!--------------------------------------------------------->
      </div>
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
    goBack: function () {
      return this.$router.go(-1);
    },
    changeCity: function () {
      console.log(this.$route.meta.city)
    }
  }
};
</script>
