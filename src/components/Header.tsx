import Link from "next/link";
import { ShoppingCart, Store } from "lucide-react";

export default function Header() {
  return (
    <header className="flex items-center justify-between rounded-xl bg-slate-50 px-5 py-4">
      {/* โลโก้ร้าน + ชื่อร้าน (คลิกแล้วกลับหน้าแรก) */}
      <Link href="/" className="flex items-center gap-2">
        <Store className="h-6 w-6" strokeWidth={1.75} />
        <h1 className="text-lg font-semibold text-slate-900">Online Shop</h1>
      </Link>

      {/* จำนวนสินค้าในตะกร้า — จะทำให้ทำงานจริงในบท useState */}
      <div className="flex items-center gap-2 text-slate-900">
        <ShoppingCart className="h-6 w-6" />
        <span className="font-semibold">0</span>
      </div>
    </header>
  );
}
