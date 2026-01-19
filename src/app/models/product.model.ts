// src/app/models/product.model.ts
export interface Product {
  id: string;
  title: string;
  icon: string;
  price: number;
  priceOld?: number;

  desc: string;
  rating: number;      // 1 → 5
  category: string;    // hoodie | tshirt | polo | bag | ...

  colors: string[];
  sizes: string[];
}
