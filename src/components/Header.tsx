import Link from "next/link";
import { Computer, ShoppingCart } from "lucide-react";

export default function Header() {
  return (
    <header className="flex items-center justify-between rounded-xl bg-slate-50 px-5 py-4">
      {/* โลโก้ร้าน + ชื่อร้าน (คลิกแล้วกลับหน้าแรก) */}
      <Link href="/" className="flex items-center gap-2">
        <Computer className="h-6 w-6" strokeWidth={1.75} />
        <h1 className="text-lg font-semibold text-slate-900">Online Shop</h1>
      </Link>

      <div className="flex items-center gap-6">
        {/* เมนูลิงก์ระหว่างหน้า */}
        <nav className="flex items-center gap-4 text-sm text-slate-500">
          <Link href="/" className="hover:text-slate-900">
            List
          </Link>
          <Link href="/products" className="hover:text-slate-900">
            Products
          </Link>
        </nav>

        {/* จำนวนสินค้าในตะกร้า — จะทำให้ทำงานจริงในบท useState */}
        <div className="flex items-center gap-2 text-slate-900">
          <ShoppingCart className="h-6 w-6" />
          <span className="font-semibold">0</span>
        </div>
      </div>
    </header>
  );
}
