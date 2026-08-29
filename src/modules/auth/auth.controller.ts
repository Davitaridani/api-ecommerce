import { Elysia } from "elysia";
import { AuthService } from "./auth.service";
import { AuthModel } from "./auth.model";

export const auth = new Elysia({ prefix: "/auth" })
  .get("/", async () => {
    return AuthService.findAll();
  })
  .get("/:id", async ({ params }) => {
    return AuthService.findOne(params.id);
  },{
    params: AuthModel.AuthParams
  })
  .post("/", async ({ body }) => {}, {
    body: AuthModel.AuthBody,
  })

