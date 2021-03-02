<template>
  <div :id="'stand-' + this.$route.params.variable">
    <Navbar />

    <div class="vw:h-500 vw:w-1000 p-relative overflow-hidden">
      <div class="image-wrapper image-background">
        <img :src="standImg" alt="stand-image" />
      </div>

      <slot />
    </div>

    <Footer />
  </div>
</template>

<script>
export default {
  name: "StandsLayout",
  props: {
    standImg: {
      type: String
    }
  }
};
</script>
