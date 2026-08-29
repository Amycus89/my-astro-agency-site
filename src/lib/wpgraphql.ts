// TODO: Harden fetchWPGraphQL() with typed responses, res.ok checks, timeout handling, useful errors, and optional authentication.
export async function fetchWPGraphQL(query: string, variables = {}) {
  // 1. Declare the variable and assign it from your environment variables
  const WP_API_URL = import.meta.env.WPGRAPHQL_ENDPOINT;

  if (!WP_API_URL) {
    throw new Error(
      "WPGRAPHQL_ENDPOINT is not set in your environment variables.",
    );
  }

  const res = await fetch(WP_API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query, variables }),
  });

  const { data, errors } = await res.json();

  if (errors) {
    console.error(errors);
    throw new Error("Failed to fetch data from WordPress GraphQL API");
  }

  return data;
}
