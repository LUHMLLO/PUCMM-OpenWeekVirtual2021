<template>
  <div class="container">
    <div v-for="(data,index) in this.computedStand" :key="index">
      <h1>id:{{data}}</h1>
    </div>
  </div>
</template>

<script>
import { GET_Stands_By_Name } from "@/graphql/Stands";
export default {
  name: "Stand",
  data() {
    return {
      stands: null,
    }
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
  computed:{
    computedStand(){
      return this.stands
    }
  },
};
</script>
