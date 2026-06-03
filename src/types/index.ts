export type ProductCategory =
  | "Beverages"
  | "Snacks"
  | "Meals"
  | "Dairy"
  | "Groceries"
  | "Other";

export interface Product {
  id: string;
  name: string;
  price: number;
  category: ProductCategory;
  stock: number;
  /** Emoji or short label used when no image is available */
  icon: string;
  image?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface OrderItem {
  productId: string;
  productName: string;
  unitPrice: number;
  quantity: number;
}

export interface Order {
  id: string;
  subtotal: number;
  tax: number;
  total: number;
  itemCount: number;
  items: OrderItem[];
  createdAt: string;
}

export type ProductFormData = Omit<Product, "id">;

export const INVENTORY_CATEGORIES: ProductCategory[] = [
  "Beverages",
  "Snacks",
  "Meals",
  "Dairy",
  "Groceries",
  "Other",
];
