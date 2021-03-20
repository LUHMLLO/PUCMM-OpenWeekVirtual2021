<template>
  <div class="d-flex justify-end content-center items-center overscroll-y-contain">
    <ul :class="[menuStyles]">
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
      menuStyles: "d-flex justify-center items-center content-center m-y-auto md:d-none"
    };
  }
};
</script>
