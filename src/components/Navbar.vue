<template>
  <div id="navbar" class="navbar bg-white">
    <div class="navbar-content container p-y-16">
      <div class="navbar-section">
        <div class="width-200">
          <router-link to="/" class="image-wrapper">
            <img src="@/assets/logo.png" alt="logo" />
          </router-link>
        </div>
      </div>
      <div class="navbar-section">
        <ul class="md:d-none d-flex justify-center items-center content-center m-y-auto">
          <li class="p-16 dropdown-wrapper mb-0 m-y-auto">
            <button class="font-md font-bold uppercase toggle p-0 border-none bg-transparent">conferencias</button>
            <div class="dropdown tangible offset-l-16 mt-16 flex-column bg-white p-16 whitespace-nowrap depth-1-grey">
              <router-link
                :to="'/auditorio/' + city.name.replace(/\s/g, '').toLowerCase()"
                class="font-bold uppercase flex-shrink-0 flex-grow-1 p-16 w-100 text-left"
                v-for="(city, index) in cities"
                :key="index"
                >Campus de {{ city.name }}</router-link
              >
            </div>
          </li>
          <li class="p-16 dropdown-wrapper mb-0 m-y-auto">
            <button class="font-md font-bold uppercase toggle p-0 border-none bg-transparent">facultades</button>
            <div class="dropdown tangible offset-l-16 mt-16 flex-column bg-white p-16 whitespace-nowrap depth-1-grey">
              <router-link
                :to="'/facultad/' + facultad.name.replace(/\s/g, '').toLowerCase()"
                class="font-bold uppercase flex-shrink-0 flex-grow-1 p-16 w-100 text-left"
                v-for="(facultad, index) in facultades"
                :key="index"
                >{{ facultad.name }}</router-link
              >
            </div>
          </li>
          <li class="p-16 mb-0 m-y-auto">
            <button class="font-md font-bold uppercase toggle p-0 border-none bg-transparent">programa</button>
          </li>
          <li class="p-16 dropdown-wrapper mb-0 m-y-auto">
            <button class="font-md font-bold uppercase toggle p-0 border-none bg-transparent">Tour Virtual</button>
            <div class="dropdown tangible offset-l-16 mt-16 flex-column bg-white p-16 whitespace-nowrap depth-1-grey">
              <router-link
                :to="'/auditorio/' + city.name.replace(/\s/g, '').toLowerCase()"
                class="font-bold uppercase flex-shrink-0 flex-grow-1 p-16 w-100 text-left"
                v-for="(city, index) in cities"
                :key="index"
                >Campus de {{ city.name }}</router-link
              >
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
      cities: [
        {
          icon: require("@/assets/campus_santiago.png"),
          name: "Santiago"
        },
        {
          icon: require("@/assets/campus_santodomingo.png"),
          name: "Santo Domingo"
        }
      ],
      facultades: [
        {
          name: "Ciencias Economicas y Administrativas",
          color: "bg-amber"
        },
        {
          name: "Ciencias Sociales, Humanidades y Artes",
          color: "bg-blue"
        },
        {
          name: "Ciencias e Ingenierias",
          color: "bg-blue-darken-4"
        },
        {
          name: "Ciencias de la Salud",
          color: "bg-amber-lighten-2"
        }
      ]
    };
  }
};
</script>
