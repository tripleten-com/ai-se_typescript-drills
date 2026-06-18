export type Product = {
  id: string;
  name: string;
  price: number;
  description: string;
};

// TODO: Lesson 4 - Use Pick or Omit to derive this from Product instead of duplicating fields.
export type CreateProductPayload = Omit<Product, "id">;

// TODO: Lesson 4 - Use Partial to make all fields of CreateProductPayload optional.
export type UpdateProductPayload = Partial<CreateProductPayload>;

export type ProductCategory = "electronics" | "clothing" | "grocery";

export type CategoryMetadata = {
  displayName: string;
  icon: string;
};

// TODO: Lesson 4 - Use Record to strictly type this dictionary.
export const CATEGORY_CONFIG: Record<ProductCategory, CategoryMetadata> = {
  electronics: { displayName: "Electronics", icon: "🔌" },
  clothing: { displayName: "Apparel", icon: "👕" },
  grocery: { displayName: "Groceries", icon: "🛒" },
};
