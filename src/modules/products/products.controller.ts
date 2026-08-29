import { Elysia } from "elysia";
import { ProductsModel } from "./products.model";
import { ProductsService } from "./products.service";

const notFound = (id: string) => ({
  success: false,
  message: `Product with id '${id}' was not found`,
});

export const products = new Elysia({ prefix: "/products" })
  .get("/", ({ query }) => ({
    success: true,
    ...ProductsService.findAll(query),
  }), { query: ProductsModel.ProductQuery })
  .get("/:id", ({ params, status }) => {
    const product = ProductsService.findOne(params.id);
    return product
      ? { success: true, data: product }
      : status(404, notFound(params.id));
  }, { params: ProductsModel.ProductParams })
  .post("/", ({ body, status }) => status(201, {
    success: true,
    data: ProductsService.create(body),
  }), { body: ProductsModel.ProductBody })
  .put("/:id", ({ params, body, status }) => {
    const product = ProductsService.update(params.id, body);
    return product
      ? { success: true, data: product }
      : status(404, notFound(params.id));
  }, {
    params: ProductsModel.ProductParams,
    body: ProductsModel.ProductUpdateBody,
  })
  .patch("/:id", ({ params, body, status }) => {
    const product = ProductsService.update(params.id, body);
    return product
      ? { success: true, data: product }
      : status(404, notFound(params.id));
  }, {
    params: ProductsModel.ProductParams,
    body: ProductsModel.ProductUpdateBody,
  })
  .delete("/:id", ({ params, status }) => {
    return ProductsService.remove(params.id)
      ? status(204)
      : status(404, notFound(params.id));
  }, { params: ProductsModel.ProductParams })
  .onError(({ code, error, status }) => {
    if (code === "VALIDATION") {
      return status(422, {
        success: false,
        message: "Request validation failed",
        details: error.message,
      });
    }
  });
