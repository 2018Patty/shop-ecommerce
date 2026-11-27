import type { Product } from "@/types/product";

// ข้อมูลสินค้าตัวอย่าง (ภายหลังจะย้ายไปเก็บใน Supabase ในบทที่ 07)
export const products: Product[] = [
  { id: 1, name: "Mouse", price: 500, icon: "mouse" },
  { id: 2, name: "Keyboard", price: 800, icon: "keyboard" },
  { id: 3, name: "Monitor", price: 4500, icon: "monitor" },
];
