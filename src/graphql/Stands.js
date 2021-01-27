
import gql from "graphql-tag";

const GET_All_Stands = gql`
      query getStands {
        stands{
          id
          Name
        }
      }`

const GET_Stands_By_ID = gql`
      query getStandsById($id: ID!) {
        stands(where:{id:$id}) {
          id
          Name
        }
      }`

const GET_Stands_By_Name = gql`
      query getStandsById($name: String!) {
        stands(where:{Name:$name}) {
          id
          Name
        }
      }`

export {
  GET_All_Stands,
  GET_Stands_By_ID,
  GET_Stands_By_Name
}