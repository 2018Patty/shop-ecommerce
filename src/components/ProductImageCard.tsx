import Image from "next/image";
import { Plus } from "lucide-react";
import type { ProductWithImage } from "@/types/product-with-image";

// สีป้ายหมวดหมู่ (พื้นอ่อน + ตัวอักษรเข้ม)
const categoryStyles: Record<string, string> = {
  เสื้อผ้า: "bg-indigo-50 text-indigo-700",
  รองเท้า: "bg-emerald-50 text-emerald-700",
  กระเป๋า: "bg-amber-50 text-amber-700",
  เครื่องประดับ: "bg-rose-50 text-rose-700",
};

type ProductImageCardProps = {
  product: ProductWithImage;
};

export default function ProductImageCard({ product }: ProductImageCardProps) {
  const badge = categoryStyles[product.category] ?? "bg-slate-100 text-slate-700";

  return (
    <div className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-3 transition hover:border-indigo-300">
      <div className="relative aspect-square overflow-hidden rounded-xl bg-slate-50">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-contain p-4 transition group-hover:scale-105"
        />
      </div>

      <div className="flex flex-1 flex-col px-1 pt-3">
        <span className={`w-fit rounded-md px-2 py-0.5 text-xs font-medium ${badge}`}>
          {product.category}
        </span>
        <h2 className="mt-2 font-semibold text-slate-900">{product.name}</h2>
        <p className="mt-1 flex-1 text-sm text-slate-500">{product.description}</p>

        <div className="mt-4 flex items-center justify-between">
          <span className="text-lg font-semibold text-slate-900">
            ฿{product.price.toLocaleString()}
          </span>
          <button className="flex items-center gap-1 rounded-full border border-slate-300 px-3 py-1.5 text-sm hover:bg-slate-50">
            <Plus className="h-4 w-4" />
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
