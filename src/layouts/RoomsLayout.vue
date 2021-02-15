<template>
  <div :id="'room-' + this.$route.meta.scene">
    <Navbar />

    <div class="vw:h-500 vw:w-1000 p-relative">
      <div class="image-wrapper image-background">
        <img :src="imagePath" :alt="'room-' + this.$route.meta.scene" />
      </div>

      <slot />
    </div>

    <Footer />
  </div>
</template>

<script>
export default {
  name: "RoomsLayout",
  computed: {
    imagePath: function () {
      switch (this.$route.meta.type) {
        case "welcome":
          return;
        default:
          return require("@/assets/rooms/" +
            this.$route.meta.city +
            "/" +
            this.$route.meta.scene +
            ".png");
      }
    },
  },
};
</script>
