export const PREDICTIVE_SEARCH_QUERY = `#graphql
  query PredictiveSearch($query: String!) {
    predictiveSearch(query: $query, types: [PRODUCT, COLLECTION]) {
      products {
        id title handle
        priceRange { minVariantPrice { amount currencyCode } }
        featuredImage { url altText }
      }
      collections {
        id title handle
        image { url altText }
      }
    }
  }
`;
