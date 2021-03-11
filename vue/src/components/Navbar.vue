<template>
  <div id="navbar" class="navbar z-index-11 depth-6" :class="[theme.background.secondary, theme.color.primary]">
    <div class="navbar-content container p-y-16">
      <div class="navbar-section">
        <router-link to="/" class="d-flex">
          <div class="width-85 m-y-auto ml-0 mr-16">
            <div class="image-wrapper">
              <img src="@/assets/brand/icon.png" alt="logo" />
            </div>
          </div>

          <div class="m-y-auto" :class="[theme.color.primary]">
            <h4 class="font-xl mt-auto mb-0">PUCMM</h4>
            <small class="font-sm font-bold mt-0 mb-auto">
              Pontificia Universidad Catolica
              <br />
              Madre y Maestra
            </small>
          </div>
        </router-link>
      </div>
      <div class="navbar-section">
        <!--------------------------------------------------------->
        <i class="cursor-pointer uil-apps font-xl d-none md:d-block" :class="[theme.color.primary]" @click="toggleSidebar" />
        <Menu :menu="menuItems" />
        <i class="cursor-pointer font-xl d-block" :class="[theme.color.primary, this.themeState ? 'uil-moon' : 'uil-sun']" @click="toggleTheme" />
        <!--------------------------------------------------------->
      </div>
    </div>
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
  }
};
</script>
