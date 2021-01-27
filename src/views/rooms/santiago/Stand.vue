<template>
  <RoomsLayout> 
    <div class="p-absolute top right bottom left vw-20 wh-20 depth-6 margin-auto padding-25 bg-baby-powder">
      <ul>
        <li v-for="(stand,id) in computed_stands" :key="id">
          <span :id="stand.id">{{stand.Name}}</span>
        </li>
      </ul>
    </div>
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
