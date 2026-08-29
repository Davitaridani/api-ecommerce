import { t } from "elysia";

export namespace ProductsModel {
  export const ProductBody = t.Object({
    name: t.String({ minLength: 1, maxLength: 120 }),
    description: t.String({ minLength: 1, maxLength: 1000 }),
    price: t.Number({ minimum: 0 }),
    category: t.String({ minLength: 1, maxLength: 80 }),
    stock: t.Integer({ minimum: 0 }),
    imageUrl: t.Optional(t.String({ format: "uri" })),
  });

  export const ProductUpdateBody = t.Partial(ProductBody);

  export const ProductParams = t.Object({
    id: t.String({ minLength: 1 }),
  });

  export const ProductQuery = t.Object({
    search: t.Optional(t.String()),
    category: t.Optional(t.String()),
    page: t.Optional(t.String()),
    limit: t.Optional(t.String()),
  });

  export type ProductBodyType = typeof ProductBody.static;
  export type ProductUpdateBodyType = typeof ProductUpdateBody.static;
  export type ProductQueryType = typeof ProductQuery.static;
}
