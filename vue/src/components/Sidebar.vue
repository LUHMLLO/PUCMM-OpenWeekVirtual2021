<template>
  <div class="p-fixed inset w-100 h-100 z-index-11" v-if="sidebarState">
    <div class="cursor-pointer p-fixed w-100 h-100 inset bg-black opacity-80 z-index-1" @click="toggleSidebar" />
    <ul :class="[sidebarStyles,theme.background.primary]" v-if="sidebarState">
      <i class="cursor-pointer uil-multiply mt-0 mr-0 mb-0 ml-auto font-xl" :class=[theme.color.primary] @click="toggleSidebar" />
      <li class="w-100 m-y-auto text-left" v-for="(item, index) in menuItems" :key="index">
        <h6 class="font-md font-bold uppercase mb-16" :class="[theme.color.primary]">{{ item.name }}</h6>
        <div class="d-flex flex-column bg-white p-y-8 bg-grey-lighten-4" :class="[theme.background.primary,theme.color.primary]">
          <router-link
            :to="item.route + child.name.replace(/[, ]+/g, '').toLowerCase()"
            class="font-bold uppercase p-8"
            v-for="(child, index) in item.children"
            :key="index"
          >
            {{ child.name }}
          </router-link>
        </div>
      </li>
    </ul>
  </div>
</template>

<script>
export default {
  props: {
    menuItems: {
      type: Array
    }
  },
  data() {
    return {
      sidebarStyles: "d-none md:d-flex flex-column scrollbar-none overflow-hidden overflow-y-scroll p-fixed top right vh:h-1000 z-index-11 p-32 depth-6"
    };
  }
};
</script>
