<template>
  <div class="d-flex justify-end content-center items-center overscroll-y-contain">
    <ul :class="[menuStyles]">
      <li class="p-16 dropdown-wrapper mb-0 m-y-auto">
        <a
          class="font-base md:font-md sm:font-sm font-bold uppercase toggle p-0 border-none bg-transparent"
          href="https://www.youtube.com/watch?v=W8uD1gqkkO8"
          target="_blank"
        >
          Bienvenida
        </a>
      </li>
      <li class="p-16 dropdown-wrapper mb-0 m-y-auto">
        <button
          :class="[theme.color.primary]"
          class="font-base md:font-md sm:font-sm font-bold uppercase dynamic-toggle p-0 border-none bg-transparent"
        >
          Programa
        </button>
        <div
          :class="[theme.color.primary, theme.background.secondary, dropdownitemsbasicstyles]"
          class="flex-wrap dynamic-toggleable p-absolute mt-16 m-x-auto right offset-r-24"
        >
          <a
            :href="programa.url"
            target="_blank"
            class="font-bold md:font-md sm:font-sm uppercase flex-shrink-0 flex-grow-1 p-16 md:p-y-10 w-100 text-left"
            v-for="programa in computed_programas"
            :key="programa.id"
          >
            {{ programa.nombre }}
          </a>
        </div>
      </li>
      <li class="p-16 dropdown-wrapper mb-0 m-y-auto" v-for="(item, index) in menuItems" :key="index">
        <router-link
          :to="'/' + $route.meta.city + item.route"
          class="font-base md:font-md sm:font-sm font-bold uppercase toggle p-0 border-none bg-transparent"
          v-if="!item.children"
        >
          {{ item.name }}
        </router-link>
        <button
          :class="[theme.color.primary]"
          class="font-base font-bold md:font-md sm:font-sm uppercase dynamic-toggle p-0 border-none bg-transparent"
          v-if="item.children"
        >
          {{ item.name }}
        </button>
        <div
          :class="[theme.color.primary, theme.background.secondary, dropdownitemsbasicstyles]"
          class="flex-wrap dynamic-toggleable p-absolute mt-16 m-x-auto right md:mt-32 md:flex-row md:width-500"
          v-if="item.children"
        >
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
            class="font-bold md:font-md sm:font-sm uppercase flex-shrink-0 flex-grow-1 p-16 md:p-y-12 w-100 text-left md:d-inline-block md:width-200"
            v-for="(child, index) in item.children"
            :key="index"
          >
            <span @click="closeSidebar">{{ child.name }}</span>
          </router-link>
        </div>
      </li>
    </ul>
  </div>
</template>

<script>
export default {
  data() {
    return {
      menuStyles: "d-flex justify-center items-center content-center m-y-auto",
      dropdownitemsbasicstyles: "flex-column p-16 depth-1-grey-darken-4",
      programas: [],
      menuItems: [
        {
          name: "Tour Virtual",
          route: "/tourvirtual"
        },
        {
          name: "Módulos Informativos",
          route: "/facultad/",
          children: [
            { name: "Ciencias económicas y Administrativas" },
            { name: "Ciencias Sociales, Humanidades y Artes" },
            { name: "Ciencias e ingenierías" },
            { name: "Ciencias de la Salud" },
            { name: "Carreras técnicas" },
            { name: "Investigación" },
            { name: "Servicios Estudiantiles" }
          ]
        }
      ]
    };
  },
  mounted() {
    this.getProgramas();
  },
  computed: {
    computed_programas() {
      return this.programas;
    }
  },
  methods: {
    getProgramas: async function () {
      await this.$axios
        .get("http://openweek2021.wh100.pucmm.edu.do/wp-json/wp/v2/programas")
        .then((programas) => {
          for (let programa of programas.data) {
            for (const [key, value] of Object.entries(programa.acf)) {
              let dia = { nombre: key, url: value };
              this.programas.push(dia);
            }
          }
        })
        .catch(console.log);
    }
  }
};
</script>
