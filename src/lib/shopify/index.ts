import { shopifyFetch } from "./client";
import { PRODUCTS_QUERY, PRODUCT_BY_HANDLE_QUERY } from "./queries/products";
import {
  COLLECTIONS_QUERY,
  COLLECTION_BY_HANDLE_QUERY,
} from "./queries/collections";
import { PREDICTIVE_SEARCH_QUERY } from "./queries/search";
import type { Product, Collection } from "./types";

export async function getAllProducts(first = 48) {
  const { body } = await shopifyFetch<{
    products: { edges: { node: Product }[] };
  }>({
    query: PRODUCTS_QUERY,
    variables: { first },
    tags: ["products"],
  });
  return body.products.edges.map(({ node }) => node);
}

export async function getProductByHandle(handle: string) {
  const { body } = await shopifyFetch<{ product: Product }>({
    query: PRODUCT_BY_HANDLE_QUERY,
    variables: { handle },
    tags: [`product-${handle}`],
  });
  return body.product;
}

export async function getAllCollections() {
  const { body } = await shopifyFetch<{
    collections: { edges: { node: Collection }[] };
  }>({
    query: COLLECTIONS_QUERY,
    variables: { first: 20 },
    tags: ["collections"],
  });
  return body.collections.edges.map(({ node }) => node);
}

export async function getCollectionByHandle(handle: string, first = 24) {
  const { body } = await shopifyFetch<{
    collection: Collection & { products: { edges: { node: Product }[] } };
  }>({
    query: COLLECTION_BY_HANDLE_QUERY,
    variables: { handle, first },
    tags: [`collection-${handle}`],
  });
  return body.collection;
}

export async function predictiveSearch(query: string) {
  const { body } = await shopifyFetch<{
    predictiveSearch: {
      products: Product[];
      collections: Collection[];
    };
  }>({
    query: PREDICTIVE_SEARCH_QUERY,
    variables: { query },
    cache: "no-store",
  });
  return body.predictiveSearch;
}
