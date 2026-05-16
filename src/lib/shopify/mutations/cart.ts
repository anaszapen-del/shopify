export const CREATE_CART_MUTATION = `#graphql
  mutation CreateCart($input: CartInput!) {
    cartCreate(input: $input) {
      cart {
        id
        checkoutUrl
        totalQuantity
        cost {
          subtotalAmount { amount currencyCode }
          totalAmount { amount currencyCode }
        }
        lines(first: 100) {
          edges {
            node {
              id
              quantity
              merchandise {
                ... on ProductVariant {
                  id title
                  price { amount currencyCode }
                  product { title handle featuredImage { url altText } }
                  selectedOptions { name value }
                }
              }
              cost {
                totalAmount { amount currencyCode }
              }
            }
          }
        }
      }
      userErrors { field message }
    }
  }
`;

export const ADD_TO_CART_MUTATION = `#graphql
  mutation AddToCart($cartId: ID!, $lines: [CartLineInput!]!) {
    cartLinesAdd(cartId: $cartId, lines: $lines) {
      cart {
        id checkoutUrl totalQuantity
        cost { subtotalAmount { amount currencyCode } }
        lines(first: 100) {
          edges {
            node {
              id quantity
              merchandise {
                ... on ProductVariant {
                  id title
                  price { amount currencyCode }
                  product { title handle featuredImage { url altText } }
                  selectedOptions { name value }
                }
              }
              cost { totalAmount { amount currencyCode } }
            }
          }
        }
      }
      userErrors { field message }
    }
  }
`;

export const UPDATE_CART_MUTATION = `#graphql
  mutation UpdateCart($cartId: ID!, $lines: [CartLineUpdateInput!]!) {
    cartLinesUpdate(cartId: $cartId, lines: $lines) {
      cart {
        id totalQuantity
        cost { subtotalAmount { amount currencyCode } }
        lines(first: 100) {
          edges {
            node {
              id quantity
              merchandise {
                ... on ProductVariant {
                  id title
                  price { amount currencyCode }
                  product { title featuredImage { url } }
                }
              }
              cost { totalAmount { amount currencyCode } }
            }
          }
        }
      }
      userErrors { field message }
    }
  }
`;

export const REMOVE_FROM_CART_MUTATION = `#graphql
  mutation RemoveFromCart($cartId: ID!, $lineIds: [ID!]!) {
    cartLinesRemove(cartId: $cartId, lineIds: $lineIds) {
      cart {
        id totalQuantity
        cost { subtotalAmount { amount currencyCode } }
        lines(first: 100) {
          edges { node { id quantity } }
        }
      }
      userErrors { field message }
    }
  }
`;
