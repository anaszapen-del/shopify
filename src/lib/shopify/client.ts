const domain = process.env.SHOPIFY_STORE_DOMAIN!;
const token = process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN!;
const apiVersion = process.env.SHOPIFY_API_VERSION!;

const endpoint = `https://${domain}/api/${apiVersion}/graphql.json`;

interface ShopifyFetchOptions<V = Record<string, unknown>> {
  query: string;
  variables?: V;
  cache?: RequestCache;
  tags?: string[];
}

export async function shopifyFetch<T, V = Record<string, unknown>>({
  query,
  variables,
  cache = "force-cache",
  tags,
}: ShopifyFetchOptions<V>): Promise<{ status: number; body: T }> {
  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Shopify-Storefront-Access-Token": token,
      },
      body: JSON.stringify({ query, variables }),
      cache,
      next: tags ? { tags } : undefined,
    });

    const body = await res.json();

    if (body.errors) {
      console.error("[Shopify API Errors]", body.errors);
      throw new Error(body.errors[0]?.message ?? "Shopify API error");
    }

    return { status: res.status, body: body.data as T };
  } catch (err) {
    console.error("[shopifyFetch] Failed:", err);
    throw err;
  }
}
