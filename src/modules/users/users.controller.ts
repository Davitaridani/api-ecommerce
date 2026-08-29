import { Elysia } from "elysia";
import { UsersService } from "./users.service";
import { UsersModel } from "./users.model";

export const users = new Elysia({ prefix: "/userses" })
  .get("/", async () => {
    return UsersService.findAll();
  })
  .get("/:id", async ({ params }) => {
    return UsersService.findOne(params.id);
  },{
    params: UsersModel.UsersParams
  })
  .post("/", async ({ body }) => {}, {
    body: UsersModel.UsersBody,
  })

