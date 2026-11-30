import { createApi } from "@reduxjs/toolkit/query/react";
import { graphqlRequestBaseQuery } from "@rtk-query/graphql-request-base-query";
import { gql } from "graphql-request";
import { GRAPHQL_URL } from "../../config";

export const gqlApi = createApi({
  reducerPath: "gqlApi",
  baseQuery: graphqlRequestBaseQuery({
    url: GRAPHQL_URL,
    prepareHeaders: (headers, { getState }) => {
      // retrieve token from the redux store
      const token = getState().auth?.token;
      if (token) {
        headers.set("Authorization", `Bearer ${token}`);
      }
      return headers;
    },
  }),
  endpoints: (builder) => ({
    // All categories (public)
    getCategories: builder.query({
      query: () => ({
        document: gql`
          query GetCategories {
            categories
          }
        `,
      }),
      transformResponse: (response) => response.categories,
    }),

    // Challenges for the table: only the fields the table displays.
    // `category` is optional; leave it out (or null) to get all the challenges.
    getChallenges: builder.query({
      query: ({ category } = {}) => ({
        document: gql`
          query GetChallenges($category: String) {
            challenges(category: $category) {
              _id
              title
              category
              level
              status
              solution_rate
            }
          }
        `,
        variables: { category: category || null },
      }),
      transformResponse: (response) => response.challenges,
    }),

    // One challenge with everything the coding workspace needs.
    getChallengeById: builder.query({
      query: (id) => ({
        document: gql`
          query GetChallengeById($id: ID!) {
            challenge(id: $id) {
              _id
              title
              description
              category
              level
              status
              solution_rate
              code {
                function_name
                code_text {
                  language
                  text
                }
                inputs {
                  name
                  type
                }
              }
              tests {
                weight
                inputs {
                  name
                  value
                }
                output
              }
              submission {
                _id
                code
                language
                passed
                score
                submittedAt
              }
            }
          }
        `,
        variables: { id },
      }),
      transformResponse: (response) => response.challenge,
    }),
  }),
});

export const {
  useGetCategoriesQuery,
  useGetChallengesQuery,
  useGetChallengeByIdQuery,
} = gqlApi;
