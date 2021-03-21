<template>
  <div class="p-fixed inset w-100 h-100 z-index-11" v-if="sidebarState">
    <div class="cursor-pointer p-fixed w-100 h-100 inset bg-black opacity-80 z-index-1" @click="toggleSidebar" />
    <div class="vw:pt-50 z-index-11" :class="[theme.background.secondary]">
      <Menu />
    </div>
  </div>
</template>

<script>
export default {
  components: {
    Menu: () => import("@/components/NMenu")
  },
  data() {
    return {};
  }
};
</script>
