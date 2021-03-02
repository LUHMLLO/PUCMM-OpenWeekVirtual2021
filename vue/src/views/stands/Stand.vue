<template>
  <StandsLayout :standImg="require('@/assets/stands/stand-1.png')">
    <div class="p-absolute vw:w-250 vw:h-50 bg-red bottom right mr-50 mb-50">
      <div class="image-wrapper">
        <img :src="standNameArt" alt="">
      </div>
    </div>
  </StandsLayout>
</template>

<script>
import { GET_Stands_By_Name } from "@/graphql/Stands";
export default {
  name: "Stand",
  components: {
    StandsLayout: () => import("@/layouts/StandsLayout")
  },
  data() {
    return {
      stands: null
    };
  },
  apollo: {
    stands: {
      query: GET_Stands_By_Name,
      variables() {
        return {
          id: this.$route.params.variable,
          name: this.$route.params.variable
        };
      }
    }
  },
  computed: {
    computedStand: function() {
      return this.stands;
    },
    Obj_Stand() {
      return this.computedStand[0];
    },
    standNameArt() {
      return this.Obj_Stand.Arte.url;
    }
  },
};
</script>
