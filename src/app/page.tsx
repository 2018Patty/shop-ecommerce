import Header from "@/components/Header";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-2xl px-4 py-10">
      <div className="rounded-2xl border border-slate-200 bg-white p-4">
        <Header />

        <p className="mt-5 mb-2 text-sm text-slate-500">Product Components</p>

        {/* ใช้ .map() วนลูปสร้าง ProductCard จากข้อมูลใน array */}
        <ul className="border-b border-slate-200 pb-2">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </ul>
      </div>
    </main>
  );
}
