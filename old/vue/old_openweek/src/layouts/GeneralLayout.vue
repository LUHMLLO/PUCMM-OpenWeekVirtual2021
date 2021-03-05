<template>
  <div :id="'room-' + this.$route.meta.scene">
    <Navbar />

    <div class="vw:h-500 vw:w-1000 p-relative overflow-hidden">
      <div class="image-wrapper image-background" v-if="imagePath">
        <img :src="imagePath" :alt="'room-' + this.$route.meta.scene" />
      </div>

      <slot />
    </div>

    <Footer />
  </div>
</template>

<script>
export default {
  name: "GeneralLayout",
  computed: {
    imagePath: function () {
      switch (this.$route.meta.type) {
        case "room":
          return require("@/assets/rooms/" + this.$route.meta.city + "/" + this.$route.meta.scene + ".png");
        case "auditorium":
          return require("@/assets/auditorium/" + this.$route.meta.scene + "-" + this.$route.params.number + ".png");
        default:
          return "";
      }
    }
  }
};
</script>
