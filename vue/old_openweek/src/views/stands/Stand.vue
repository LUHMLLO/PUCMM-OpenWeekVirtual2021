<template>
  <div>
    <StandsLayout :standImg="require('@/assets/stands/stand-1.png')" v-if="this.stands">
      <div class="p-absolute vw:w-250 vw:h-50 bg-red bottom left ml-50 mb-50">
        <div class="image-wrapper p-relative h-100">
          <img :src="this.Obj_Stand.Arte.url" alt="" />
        </div>
      </div>
      <div class="p-absolute vw:w-250 vw:h-50 bg-red bottom right mr-50 mb-50">
        <div class="image-wrapper p-relative h-100">
          <img :src="this.Obj_Stand.Banner_Centro.url" alt="" />
        </div>
      </div>
      <div class="p-absolute vw:w-250 vw:h-50 bg-red top left ml-50 mt-50">
        <div class="image-wrapper p-relative h-100">
          <img :src="this.Obj_Stand.Banner_Izquierda.url" alt="" />
        </div>
      </div>
      <div class="p-absolute vw:w-250 vw:h-50 bg-red top right mr-50 mt-50">
        <div class="image-wrapper p-relative h-100">
          <img :src="this.Obj_Stand.Banner_Derecha.url" alt="" />
        </div>
      </div>
    </StandsLayout>
  </div>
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
    Obj_Stand() {
      return this.stands[0];
    }
  }
};
</script>
