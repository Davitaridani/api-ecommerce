import { t } from 'elysia'
  
export namespace UsersModel {
  export const UsersBody = t.Object({
    name: t.String(),
  });

  // Define it as TypeScript type
  export type UsersBodyType = typeof UsersBody.static;

  export const UsersParams = t.Object({
    id: t.String(),
  });
}
