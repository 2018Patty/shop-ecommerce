import { Computer, ShoppingCart } from "lucide-react";

export default function Header() {
  return (
    <header className="flex items-center justify-between rounded-xl bg-slate-50 px-5 py-4">
      {/* โลโก้ร้าน + ชื่อร้าน */}
      <div className="flex items-center gap-2">
        <Computer className="h-6 w-6" strokeWidth={1.75} />
        <h1 className="text-lg font-semibold text-slate-900">Online Shop</h1>
      </div>

      {/* จำนวนสินค้าในตะกร้า — จะทำให้ทำงานจริงในบท useState */}
      <div className="flex items-center gap-2 text-slate-900">
        <ShoppingCart className="h-6 w-6" />
        <span className="font-semibold">0</span>
      </div>
    </header>
  );
}
