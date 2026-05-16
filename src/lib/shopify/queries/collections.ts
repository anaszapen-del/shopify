export const COLLECTIONS_QUERY = `#graphql
  query GetCollections($first: Int!) {
    collections(first: $first) {
      edges {
        node {
          id
          title
          handle
          description
          image { url altText }
        }
      }
    }
  }
`;

export const COLLECTION_BY_HANDLE_QUERY = `#graphql
  query GetCollectionByHandle($handle: String!, $first: Int!) {
    collection(handle: $handle) {
      id
      title
      description
      handle
      image { url altText }
      products(first: $first) {
        edges {
          node {
            id title handle
            priceRange { minVariantPrice { amount currencyCode } }
            compareAtPriceRange { minVariantPrice { amount currencyCode } }
            featuredImage { url altText width height }
            images(first: 2) {
              edges { node { url altText width height } }
            }
            variants(first: 1) {
              edges { node { id availableForSale price { amount currencyCode } compareAtPrice { amount currencyCode } } }
            }
            tags
          }
        }
      }
    }
  }
`;
