import { ApolloClient, HttpLink, InMemoryCache } from "@apollo/client";

const client = new ApolloClient({
  link: new HttpLink({
    uri:
      (import.meta.env.VITE_GRAPHQL_HTTP || "http://localhost:4000") + "/api",
  }),
  cache: new InMemoryCache(),
});

export default client;
