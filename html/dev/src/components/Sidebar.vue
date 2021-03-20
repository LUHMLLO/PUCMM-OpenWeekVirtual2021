<template>
  <div class="p-fixed inset w-100 h-100 z-index-11" v-if="sidebarState">
    <div class="cursor-pointer p-fixed w-100 h-100 inset bg-black opacity-80 z-index-1" @click="toggleSidebar" />
    <ul :class="[sidebarStyles, theme.background.secondary]" v-if="sidebarState">
      <div class="d-flex justify-between">
        <div class="d-flex">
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
        </div>
        <i class="cursor-pointer uil-multiply mr-0 m-y-auto font-xl" :class="[theme.color.primary]" @click="toggleSidebar" />
      </div>

      <li class="w-100 m-y-auto text-left" v-for="(item, index) in menuItems" :key="index">
        <router-link :to="'/' + $route.meta.city + item.route" class="font-md font-bold uppercase mb-16" v-if="!item.children">
          {{ item.name }}
        </router-link>
        <h6 class="font-md font-bold uppercase mb-16" :class="[theme.color.primary]" v-if="item.children">{{ item.name }}</h6>
        <div class="d-flex flex-column p-y-8" v-if="item.children">
          <div class="d-block p-8" @click="toggleSidebar" v-for="(child, index) in item.children" :key="index">
            <router-link
              :to="
                '/' +
                $route.meta.city +
                item.route +
                child.name
                  .normalize('NFD')
                  .replace(/[\u0300-\u036f]/g, '')
                  .replace(/[, ]+/g, '-')
                  .toLowerCase()
              "
              class="font-bold uppercase d-block"
            >
              {{ child.name }}
            </router-link>
          </div>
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
      sidebarStyles:
        "d-none md:d-flex flex-column scrollbar-none overflow-hidden overflow-y-scroll p-fixed top left vh:h-1000 z-index-11 p-32 depth-6"
    };
  }
};
</script>
