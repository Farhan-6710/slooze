import { gql } from "@apollo/client";

export const GET_PRODUCTS = gql`
  query Products {
    products {
      id
      name
      sku
      category
      price
      quantity
      description
      imageUrl
      status
      createdAt
      updatedAt
    }
  }
`;

export const GET_PRODUCT = gql`
  query Product($id: ID!) {
    product(id: $id) {
      id
      name
      sku
      category
      price
      quantity
      description
      imageUrl
      status
      createdAt
      updatedAt
    }
  }
`;
