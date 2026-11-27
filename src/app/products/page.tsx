import Header from "@/components/Header";
import ProductImageCard from "@/components/ProductImageCard";
import { productsWithImage } from "@/data/products-with-image";

// หน้า /products — แสดงสินค้าแบบการ์ดมีรูปภาพ เรียงเป็น grid
export default function ProductsPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-10">
      <div className="rounded-2xl border border-slate-200 bg-white p-4">
        <Header />

        <p className="mt-5 mb-3 text-sm text-slate-500">
          สินค้าทั้งหมด · {productsWithImage.length} รายการ
        </p>

        {/* grid: มือถือ 1 คอลัมน์ → แท็บเล็ต 2 → จอใหญ่ 4 */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {productsWithImage.map((product) => (
            <ProductImageCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </main>
  );
}
