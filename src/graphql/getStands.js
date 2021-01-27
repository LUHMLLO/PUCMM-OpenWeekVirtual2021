
import gql from "graphql-tag";

const GET_All_Stands = gql`
      query getStands {
        stands{
          id
          Name
        }
      }`


export default GET_All_Stands