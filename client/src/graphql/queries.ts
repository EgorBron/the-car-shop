import { gql } from "@apollo/client";

export const GET_ALL = gql`query GetAll($search: String = null) {
  cars(search: $search) {
  	id
    brand
    model
    color
    model_year
    img_src
    price
    description
    availability
  }
}`

export const GET_BY_ID = gql`query GetSpecific($id: Int!) {
  car(id: $id) {
  	id
    brand
    model
    color
    model_year
    img_src
    price
    description
    availability
  }
}`