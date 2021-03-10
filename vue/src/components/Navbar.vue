<template>
  <div id="navbar" class="navbar bg-white z-index-11 depth-6">
    <div class="navbar-content container p-y-16">
      <div class="navbar-section">
        <div class="width-200">
          <router-link to="/" class="image-wrapper">
            <img src="@/assets/brand/logo.png" alt="logo" />
          </router-link>
        </div>
      </div>
      <div class="navbar-section">
        <!--------------------------------------------------------->
        <i class="cursor-pointer uil-apps font-xl d-none md:d-block" @click="toggleSidebar" />
        <Menu :menu="menuItems" />
        <div class="cursor-pointer d-inline-block p-x-16" @click="toggleSettings">
          <i class="uil-slider-h font-lg d-block" style="line-height: 0 !important" />
          <i class="uil-slider-h font-lg d-block offset-y-12" style="line-height: 0 !important; transform: scaleX(-1)" />
          <i class="uil-slider-h font-lg d-block" style="line-height: 0 !important" />
        </div>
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
