"use server";

import { shopifyFetch } from "./client";
import {
  CREATE_CART_MUTATION,
  ADD_TO_CART_MUTATION,
  UPDATE_CART_MUTATION,
  REMOVE_FROM_CART_MUTATION,
} from "./mutations/cart";
import type { Cart } from "./types";

export async function createCart(
  variantId: string,
  quantity = 1,
): Promise<Cart> {
  const { body } = await shopifyFetch<{ cartCreate: { cart: Cart } }>({
    query: CREATE_CART_MUTATION,
    variables: { input: { lines: [{ merchandiseId: variantId, quantity }] } },
    cache: "no-store",
  });
  return body.cartCreate.cart;
}

export async function addToCart(
  cartId: string,
  variantId: string,
  quantity = 1,
): Promise<Cart> {
  const { body } = await shopifyFetch<{ cartLinesAdd: { cart: Cart } }>({
    query: ADD_TO_CART_MUTATION,
    variables: { cartId, lines: [{ merchandiseId: variantId, quantity }] },
    cache: "no-store",
  });
  return body.cartLinesAdd.cart;
}

export async function updateCartLine(
  cartId: string,
  lineId: string,
  quantity: number,
): Promise<Cart> {
  const { body } = await shopifyFetch<{ cartLinesUpdate: { cart: Cart } }>({
    query: UPDATE_CART_MUTATION,
    variables: { cartId, lines: [{ id: lineId, quantity }] },
    cache: "no-store",
  });
  return body.cartLinesUpdate.cart;
}

export async function removeFromCart(
  cartId: string,
  lineId: string,
): Promise<Cart> {
  const { body } = await shopifyFetch<{ cartLinesRemove: { cart: Cart } }>({
    query: REMOVE_FROM_CART_MUTATION,
    variables: { cartId, lineIds: [lineId] },
    cache: "no-store",
  });
  return body.cartLinesRemove.cart;
}
