<template>
  <div class="d-flex justify-end content-center items-center overscroll-y-contain">
    <ul :class="[menuStyles]">
      <li class="p-16 dropdown-wrapper mb-0 m-y-auto">
        <button :class="[theme.color.primary]" class="font-md font-bold uppercase toggle p-0 border-none bg-transparent">Programa</button>
        <div
          :class="[theme.color.primary, theme.background.secondary]"
          class="dropdown tangible offset-l-16 mt-16 flex-column p-16 whitespace-nowrap depth-1-grey-darken-4"
        >
          <a
            :href="programa.url"
            target="_blank"
            class="font-bold uppercase flex-shrink-0 flex-grow-1 p-16 w-100 text-left"
            v-for="programa in computed_programas"
            :key="programa.id"
          >
            {{ programa.nombre }}
          </a>
        </div>
      </li>
      <li class="p-16 dropdown-wrapper mb-0 m-y-auto" v-for="(item, index) in menu" :key="index">
        <router-link
          :to="'/' + $route.meta.city + item.route"
          class="font-md font-bold uppercase toggle p-0 border-none bg-transparent"
          v-if="!item.children"
        >
          {{ item.name }}
        </router-link>
        <button :class="[theme.color.primary]" class="font-md font-bold uppercase toggle p-0 border-none bg-transparent" v-if="item.children">
          {{ item.name }}
        </button>
        <div
          :class="[theme.color.primary, theme.background.secondary]"
          class="dropdown tangible offset-l-16 mt-16 flex-column p-16 whitespace-nowrap depth-1-grey-darken-4"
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
            class="font-bold uppercase flex-shrink-0 flex-grow-1 p-16 w-100 text-left"
            v-for="(child, index) in item.children"
            :key="index"
          >
            {{ child.name }}
          </router-link>
        </div>
      </li>
      <li class="p-16 dropdown-wrapper mb-0 m-y-auto">
        <a class="font-md font-bold uppercase toggle p-0 border-none bg-transparent" href="https://www.youtube.com/watch?v=W8uD1gqkkO8" target="_blank">Auditorio</a>
      </li>
    </ul>
  </div>
</template>

<script>
export default {
  props: {
    menu: {
      type: Array
    }
  },
  data() {
    return {
      menuStyles: "d-flex justify-center items-center content-center m-y-auto md:d-none",
      programas: []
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
