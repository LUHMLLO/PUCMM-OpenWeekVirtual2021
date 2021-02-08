<template>
  <RoomsLayout> 
  </RoomsLayout>
</template>

<script>
import {GET_Stands_By_Name} from '../../../graphql/Stands'
export default {
  name: "Stand",
  data() {
    return {
      stands: [],
      routeParameter: this.$route.params.variable
    };
  },
  apollo: {
    stands: {
      query: GET_Stands_By_Name,
      variables() {
        return {
          id: this.routeParameter,
          name: this.routeParameter
        };
      }
    }
  },
  computed:{
    computed_stands: function(){
      return this.stands
    }
  }
};
</script>
