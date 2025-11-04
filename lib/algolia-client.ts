import algoliasearch from "algoliasearch";

export const searchClient = algoliasearch(
  process.env.NEXT_PUBLIC_ALGOLIA_API_ID!,
  process.env.NEXT_PUBLIC_ALGOLIA_SEARCH!
);
