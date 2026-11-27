import { Keyboard, Monitor, Mouse } from "lucide-react";
import type { Product } from "@/types/product";

// จับคู่ชื่อไอคอน (string) กับ component ของไอคอน
const icons = {
  mouse: Mouse,
  keyboard: Keyboard,
  monitor: Monitor,
};

// รับข้อมูลสินค้าผ่าน props แล้วแสดงผลเป็น 1 แถว
type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  const Icon = icons[product.icon];

  return (
    <li className="flex items-center gap-4 py-2">
      <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-slate-50">
        <Icon className="h-6 w-6" strokeWidth={1.75} />
      </div>

      <div className="flex-1">
        <h2 className="font-semibold">{product.name}</h2>
        <p className="text-slate-500">฿{product.price.toLocaleString()}</p>
      </div>

      <button className="rounded-full border border-slate-300 px-4 py-1.5 text-sm hover:bg-slate-50">
        Add to Cart
      </button>
    </li>
  );
}
