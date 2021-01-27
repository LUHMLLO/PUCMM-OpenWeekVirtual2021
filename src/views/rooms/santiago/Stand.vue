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
import GET_All_Stands from '../../../graphql/getStands'
export default {
  name: "Stand",
  data() {
    return {
      stands: []
    };
  },
  apollo: {
    stands: {
      query: GET_All_Stands
    }
  },
  computed:{
    computed_stands: function(){
      return this.stands
    }
  }
};
</script>
