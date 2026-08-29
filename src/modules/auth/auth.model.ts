import { t } from 'elysia'
  
export namespace AuthModel {
  export const AuthBody = t.Object({
    name: t.String(),
  });

  // Define it as TypeScript type
  export type AuthBodyType = typeof AuthBody.static;

  export const AuthParams = t.Object({
    id: t.String(),
  });
}
