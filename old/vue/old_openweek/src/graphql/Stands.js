import gql from "graphql-tag";

const GET_All_Stands = gql`
  query getStands {
    stands {
      id
      Nombre
    }
  }
`;

const GET_Stands_By_ID = gql`
  query getStandsById($id: ID!) {
    stands(where: { id: $id }) {
      id
      Nombre
    }
  }
`;

const GET_Stands_By_Name = gql`
  query getStandsByName($name: String!) {
    stands(where: { Nombre: $name }) {
      id
      Nombre
      Arte {url}
      Banner_Centro {url}
      Banner_Izquierda {url}
      Banner_Derecha {url}
    }
  }
`;

export { GET_All_Stands, GET_Stands_By_ID, GET_Stands_By_Name };
