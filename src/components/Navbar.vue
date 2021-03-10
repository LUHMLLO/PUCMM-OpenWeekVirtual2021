<template>
  <div id="navbar" class="navbar bg-white z-index-11 depth-6">
    <div class="navbar-content container p-y-16">
      <div class="navbar-section z-index-11">
        <div class="width-200">
          <router-link to="/" class="image-wrapper">
            <img src="@/assets/brand/logo.png" alt="logo" />
          </router-link>
        </div>
      </div>
      <div class="navbar-section z-index-1">
        <i class="cursor-pointer uil-apps font-xl d-none md:d-block" @click="showSidebar = !showSidebar" />
        <ul :class="[navigationStyles.desktop]">
          <li class="p-16 dropdown-wrapper mb-0 m-y-auto" v-for="(item, index) in menuItems" :key="index">
            <button class="font-md font-bold uppercase toggle p-0 border-none bg-transparent">{{ item.name }}</button>
            <div class="dropdown tangible offset-l-16 mt-16 flex-column bg-white p-16 whitespace-nowrap depth-1-grey" v-if="item.route">
              <router-link
                :to="item.route + child.name.replace(/[, ]+/g, '').toLowerCase()"
                class="font-bold uppercase flex-shrink-0 flex-grow-1 p-16 w-100 text-left"
                v-for="(child, index) in item.children"
                :key="index"
              >
                {{ child.name }}
              </router-link>
            </div>
          </li>
        </ul>
        <div class="cursor-pointer p-fixed w-100 h-100 inset bg-black opacity-80 z-index-1" v-if="showSidebar" @click="showSidebar = !showSidebar" />
        <ul :class="[navigationStyles.movil]" v-if="showSidebar">
          <i class="cursor-pointer uil-multiply mt-0 mr-0 mb-50 ml-auto font-xl" @click="showSidebar = !showSidebar" />
          <li class="w-100 m-y-auto text-left" v-for="(item, index) in menuItems" :key="index">
            <h6 class="font-md font-bold uppercase mb-16 color-grey-darken-3">{{ item.name }}</h6>
            <div class="d-flex flex-column bg-white p-y-8 bg-grey-lighten-4">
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
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      navigationStyles: {
        desktop: "d-flex justify-center items-center content-center m-y-auto md:d-none",
        movil: "d-none md:d-block scrollbar-none overflow-hidden overflow-y-scroll p-fixed top right bg-white vh:h-1000 z-index-11 p-32 depth-6"
      },

      showSidebar: false,

      menuItems: [
        {
          name: "Auditorio",
          route: "/auditorio/",
          children: [{ name: "Campus de Santiago" }, { name: "Campus de Santo Domingo" }]
        },
        {
          name: "Facultades",
          route: "/facultad/",
          children: [
            { name: "Ciencias Economicas y Administrativas" },
            { name: "Ciencias Sociales, Humanidades y Artes" },
            { name: "Ciencias e Ingenierias" },
            { name: "Ciencias de la Salud" }
          ]
        },
        {
          name: "Programa",
          children: [{ name: "Campus de Santiago" }, { name: "Campus de Santo Domingo" }]
        },
        {
          name: "Tour Virtual",
          children: [{ name: "Campus de Santiago" }, { name: "Campus de Santo Domingo" }]
        }
      ]
    };
  }
};
</script>
