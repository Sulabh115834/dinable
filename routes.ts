import { type RouteConfig, index, route } from "@react-router/dev/routes";
export default [
  index("routes/home.tsx"),
  route("restaurants", "routes/restaurants.tsx"),
  route("how-it-works", "routes/how.tsx"),
] satisfies RouteConfig;
