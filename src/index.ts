import { users } from "./modules/users/users.controller";
import { auth } from "./modules/auth/auth.controller";
import { products } from "./modules/products/products.controller";
import { Elysia } from "elysia";

const app = new Elysia().get("/", () => ({
  message: "Elysia REST API",
  endpoints: "/products",
})).use(auth)
  .use(users)
  .use(products)
  .listen(3000);

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`
);
