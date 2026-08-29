import type { ProductsModel } from "./products.model";

export type Product = ProductsModel.ProductBodyType & {
  id: string;
  createdAt: string;
  updatedAt: string;
};

export abstract class ProductsService {
  private static products: Product[] = [];

  static findAll(query: ProductsModel.ProductQueryType) {
    const page = Math.max(1, Number.parseInt(query.page ?? "1", 10) || 1);
    const limit = Math.min(100, Math.max(1, Number.parseInt(query.limit ?? "10", 10) || 10));
    const search = query.search?.trim().toLowerCase();
    const category = query.category?.trim().toLowerCase();

    const filtered = this.products.filter((product) => {
      const matchesSearch = !search || [product.name, product.description]
        .some((value) => value.toLowerCase().includes(search));
      const matchesCategory = !category || product.category.toLowerCase() === category;
      return matchesSearch && matchesCategory;
    });

    return {
      data: filtered.slice((page - 1) * limit, page * limit),
      meta: {
        total: filtered.length,
        page,
        limit,
        totalPages: Math.ceil(filtered.length / limit),
      },
    };
  }

  static findOne(id: string) {
    return this.products.find((product) => product.id === id);
  }

  static create(data: ProductsModel.ProductBodyType): Product {
    const now = new Date().toISOString();
    const product: Product = {
      id: crypto.randomUUID(),
      ...data,
      createdAt: now,
      updatedAt: now,
    };

    this.products.push(product);
    return product;
  }

  static update(id: string, data: ProductsModel.ProductUpdateBodyType) {
    const product = this.findOne(id);
    if (!product) return undefined;

    Object.assign(product, data, { updatedAt: new Date().toISOString() });
    return product;
  }

  static remove(id: string) {
    const index = this.products.findIndex((product) => product.id === id);
    if (index === -1) return false;

    this.products.splice(index, 1);
    return true;
  }
}
