# 🏪 Online Shop — โปรเจกต์ประกอบการสอนวิชา Web Programming

ร้านค้าออนไลน์ขายอุปกรณ์คอมพิวเตอร์ พัฒนาด้วย **Next.js + React + TypeScript + Tailwind CSS**
โปรเจกต์นี้ค่อย ๆ พัฒนาทีละขั้น ตั้งแต่หน้าแสดงสินค้า ไปจนถึงระบบตะกร้าและบันทึกคำสั่งซื้อลงฐานข้อมูล

## ลำดับการเรียน

| Step | หัวข้อ | สิ่งที่จะได้เรียนรู้ |
|---|---|---|
| **1** | **ติดตั้งโปรเจกต์ + สร้าง UI หน้าแสดงสินค้า** | โครงสร้าง Next.js, Component, Props, `.map()`, Tailwind |
| 2 | useState | Local State และการเปลี่ยนแปลงข้อมูล |
| 3 | Props & Lifting State Up | การส่งข้อมูลระหว่าง Component |
| 4 | Local Storage | การจัดเก็บข้อมูลฝั่ง Client |
| 5 | Context API | แนวคิด Global State |
| 6 | Zustand | จัดการ Global State ด้วย Library |
| 7 | Zustand + Persist | พัฒนาระบบ Shopping Cart |
| 8 | Next.js + Supabase | Checkout และบันทึกคำสั่งซื้อลงฐานข้อมูล |

---

# Step 1: ติดตั้งโปรเจกต์และสร้าง UI หน้าแสดงสินค้า

## เป้าหมาย

Step นี้มี 2 หน้า (ยังไม่ต้องกดปุ่มได้ — ปุ่มจะทำงานใน Step 2)

| URL | หน้า | อธิบายในข้อ |
|---|---|---|
| `/` | **หน้าแรก** — การ์ดสินค้ามีรูป เรียงแบบ grid | 1.7 |
| `/list` | สินค้าแบบรายการ (ไม่มีเมนูลิงก์ไป ต้องพิมพ์ URL เอง) | 1.5 |

เริ่มจากหน้า `/list` ซึ่งโค้ดสั้นและเข้าใจง่ายกว่า หน้าตาแบบนี้

```
┌──────────────────────────────────────────────┐
│ ┌──────────────────────────────────────────┐ │
│ │ 🏪  Online Shop                     🛒 0 │ │
│ └──────────────────────────────────────────┘ │
│ Product Components                           │
│ [🖱]  Mouse                   ( Add to Cart )│
│       ฿500                                   │
│ [⌨]  Keyboard                ( Add to Cart )│
│       ฿800                                   │
│ [🖵]  Monitor                 ( Add to Cart )│
│       ฿4,500                                 │
│ ──────────────────────────────────────────── │
└──────────────────────────────────────────────┘
```

## 1.1 สิ่งที่ต้องติดตั้งก่อนเริ่ม

| โปรแกรม | ใช้ทำอะไร | ตรวจสอบเวอร์ชัน |
|---|---|---|
| [Node.js](https://nodejs.org) (LTS, v20 ขึ้นไป) | รัน JavaScript นอกเบราว์เซอร์ และมาพร้อม `npm` | `node -v` |
| [VS Code](https://code.visualstudio.com) | โปรแกรมเขียนโค้ด | — |
| Git | จัดการเวอร์ชันของโค้ด | `git -v` |

Extension ของ VS Code ที่แนะนำ: **Tailwind CSS IntelliSense**, **ESLint**

## 1.2 สร้างโปรเจกต์ด้วย create-next-app

เปิด Terminal แล้วรันคำสั่ง

```bash
npx create-next-app@latest shop
```

โปรแกรมจะถามตัวเลือก ให้ตอบดังนี้

| คำถาม | คำตอบ |
|---|---|
| TypeScript | **Yes** |
| ESLint | **Yes** |
| React Compiler | No |
| Tailwind CSS | **Yes** |
| ใช้โฟลเดอร์ `src/` | **Yes** |
| App Router | **Yes** |
| ปรับแต่ง import alias | No (ใช้ค่าเริ่มต้น `@/*`) |

> หรือใช้คำสั่งเดียวไม่ต้องตอบคำถาม
> ```bash
> npx create-next-app@latest shop --ts --tailwind --eslint --app --src-dir --import-alias "@/*" --use-npm
> ```

จากนั้นเข้าไปในโฟลเดอร์ และติดตั้งไลบรารีไอคอน [lucide-react](https://lucide.dev/icons)

```bash
cd shop
npm install lucide-react
```

## 1.3 รันโปรเจกต์

```bash
npm run dev
```

เปิดเบราว์เซอร์ไปที่ <http://localhost:3000> — เมื่อแก้โค้ดแล้วบันทึก หน้าเว็บจะอัปเดตเองทันที (Hot Reload)

| คำสั่ง | ความหมาย |
|---|---|
| `npm run dev` | รันโหมดพัฒนา |
| `npm run build` | build สำหรับใช้งานจริง (ใช้ตรวจว่าโค้ดไม่มี error) |
| `npm run start` | รันเวอร์ชันที่ build แล้ว |
| `npm run lint` | ตรวจคุณภาพโค้ดด้วย ESLint |

## 1.4 โครงสร้างไฟล์

```
shop/
├── public/                  ← ไฟล์ static (รูป, ไอคอน) เรียกได้จาก "/ชื่อไฟล์"
├── src/
│   ├── app/                 ← App Router: โฟลเดอร์ = URL
│   │   ├── layout.tsx       ← โครงหน้าที่ครอบทุกหน้า (<html>, <body>, ฟอนต์)
│   │   ├── page.tsx         ← หน้าแรก (การ์ดมีรูป)  →  http://localhost:3000/
│   │   ├── list/
│   │   │   └── page.tsx     ← หน้าแบบรายการ  →  http://localhost:3000/list
│   │   ├── globals.css      ← CSS ทั้งเว็บ (โหลด Tailwind)
│   │   └── favicon.ico      ← ไอคอนบนแท็บเบราว์เซอร์
│   ├── components/          ← ⭐ Component ที่เราสร้างเอง
│   │   ├── Header.tsx       ← แถบบน: โลโก้ + ชื่อร้าน + ตะกร้า
│   │   ├── ProductCard.tsx  ← สินค้า 1 แถว
│   │   └── ProductImageCard.tsx ← การ์ดสินค้าแบบมีรูป
│   ├── data/
│   │   ├── products.ts      ← ⭐ ข้อมูลสินค้า
│   │   └── products-with-image.ts
│   └── types/
│       ├── product.ts       ← ⭐ โครงสร้างข้อมูล (TypeScript type)
│       └── product-with-image.ts
├── next.config.ts           ← ตั้งค่า Next.js
├── tsconfig.json            ← ตั้งค่า TypeScript (รวมถึง alias "@/")
├── package.json             ← รายชื่อไลบรารีและคำสั่ง npm
└── eslint.config.mjs        ← ตั้งค่า ESLint
```

ไฟล์ที่มี ⭐ คือไฟล์ที่เราสร้างเพิ่มเอง โฟลเดอร์ `components/`, `data/`, `types/` ไม่ใช่ข้อบังคับของ Next.js
แต่เป็นการจัดระเบียบโค้ดที่นิยมใช้ — **แยกข้อมูล (data) ออกจากการแสดงผล (component)**

## 1.5 เขียนโค้ดทีละไฟล์

### ① `src/types/product.ts` — กำหนดหน้าตาของข้อมูลสินค้า

```ts
// โครงสร้างข้อมูลสินค้า 1 ชิ้น
export type Product = {
  id: number;
  name: string;
  price: number;
  icon: "mouse" | "keyboard" | "monitor"; // ชื่อไอคอนที่จะแสดง
};
```

- `type` ของ TypeScript บอกว่าสินค้า 1 ชิ้น **ต้องมี** field อะไรบ้าง และแต่ละ field เป็นชนิดอะไร
- `"mouse" | "keyboard" | "monitor"` เรียกว่า **union type** — ค่าต้องเป็น 1 ใน 3 คำนี้เท่านั้น ถ้าพิมพ์ผิด VS Code จะขีดเส้นแดงทันที

### ② `src/data/products.ts` — ข้อมูลสินค้า

```ts
import type { Product } from "@/types/product";

// ข้อมูลสินค้าตัวอย่าง (ภายหลังจะย้ายไปเก็บใน Supabase)
export const products: Product[] = [
  { id: 1, name: "Mouse", price: 500, icon: "mouse" },
  { id: 2, name: "Keyboard", price: 800, icon: "keyboard" },
  { id: 3, name: "Monitor", price: 4500, icon: "monitor" },
];
```

- `Product[]` = array ของ `Product`
- `@/` คือ alias ที่ชี้ไปยังโฟลเดอร์ `src/` (ตั้งไว้ใน `tsconfig.json`) ไม่ต้องเขียน `../../` ยาว ๆ
- เก็บ `icon` เป็น **ข้อความ** (string) ไม่ใช่ตัว component เพราะในอนาคตข้อมูลจะมาจากฐานข้อมูล ซึ่งเก็บได้แค่ข้อความ/ตัวเลข

### ③ `src/components/ProductCard.tsx` — แสดงสินค้า 1 แถว

```tsx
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
```

- **Component** คือฟังก์ชันที่ return JSX — ชื่อต้องขึ้นต้นด้วยตัวพิมพ์ใหญ่ (`ProductCard`)
- **Props** คือข้อมูลที่ส่งเข้ามาใน component เหมือน "พารามิเตอร์ของฟังก์ชัน" — `{ product }` คือการ destructure เอา `props.product` ออกมา
- `icons[product.icon]` — ใช้ object เป็น "ตารางค้นหา" แปลงข้อความ `"mouse"` → component `<Mouse />`
  ตัวแปรต้องชื่อขึ้นต้นตัวพิมพ์ใหญ่ (`Icon`) React จึงจะรู้ว่าเป็น component
- `{product.name}` — วงเล็บปีกกาใน JSX ใช้แทรกค่า JavaScript
- `toLocaleString()` — จัดรูปแบบตัวเลข `4500` → `4,500`

### ④ `src/components/Header.tsx` — แถบบน

```tsx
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
```

- `justify-between` ดันลูก 2 ก้อนไปชิดซ้ายและขวา
- `<Link href="/">` ของ Next.js ใช้แทน `<a>` — คลิกโลโก้แล้วกลับหน้าแรก โดย **ไม่โหลดทั้งหน้าใหม่** (เร็วกว่า)
- ตัวเลข `0` ยังเขียนตายตัว (hard-code) — ใน Step 2 จะเปลี่ยนเป็น state

### ⑤ `src/app/list/page.tsx` — หน้า `/list` ประกอบทุกอย่างเข้าด้วยกัน

```tsx
import Header from "@/components/Header";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";

// หน้า /list — แสดงสินค้าแบบรายการ (ไม่มีเมนูลิงก์มา เข้าได้จาก URL โดยตรง)
export default function ListPage() {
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
```

- สร้างโฟลเดอร์ `list/` ใน `app/` แล้วใส่ `page.tsx` = ได้หน้า `/list` ทันที **ไม่ต้องมีเมนูหรือลิงก์มาที่หน้านี้** ก็พิมพ์ URL เข้าได้
- `products.map(...)` แปลง array ข้อมูล 3 ชิ้น → `<ProductCard />` 3 ตัว
  ถ้าเพิ่มสินค้าใน `products.ts` หน้าเว็บจะเพิ่มแถวให้เองโดยไม่ต้องแก้ไฟล์นี้
- `key={product.id}` — React ต้องการ key ที่ **ไม่ซ้ำกัน** ในทุกรายการที่สร้างจาก `.map()` เพื่อติดตามว่ารายการไหนเปลี่ยน
- `product={product}` — ส่ง props ชื่อ `product` เข้าไปใน `ProductCard`
- `mx-auto max-w-2xl` — จัดกล่องให้อยู่กลางจอ กว้างไม่เกิน 672px

### ⑥ `src/app/layout.tsx` — ตั้งค่าฟอนต์และ `<html>`

```tsx
import type { Metadata } from "next";
import { Google_Sans } from "next/font/google";
import "./globals.css";

// next/font จะดาวน์โหลดฟอนต์ตอน build แล้วเสิร์ฟจากเว็บเราเอง
const googleSans = Google_Sans({
  variable: "--font-google-sans",
  subsets: ["latin", "thai"],
  style: ["normal", "italic"],
  axes: ["opsz"],
});

export const metadata: Metadata = {
  title: "Online Shop",
  description: "ร้านค้าออนไลน์สำหรับวิชา Web Programming",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="th" className={`${googleSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-white text-slate-900">{children}</body>
    </html>
  );
}
```

- `layout.tsx` ครอบทุกหน้า — `children` คือเนื้อหาของ `page.tsx`
- `metadata` กำหนด `<title>` บนแท็บเบราว์เซอร์
- `next/font/google` โหลด Google Font แบบไม่ต้องใส่ `<link>` เอง และไม่ทำให้หน้ากระตุกตอนโหลดฟอนต์

### ⑦ `src/app/globals.css` — ผูกฟอนต์เข้ากับ Tailwind

```css
@import "tailwindcss";

@theme inline {
  --font-sans: var(--font-google-sans);
}

body {
  font-family: var(--font-google-sans), sans-serif;
}
```

## 1.6 ความรู้ที่ใช้ใน Step นี้

### Next.js App Router

| แนวคิด | อธิบาย |
|---|---|
| File-based routing | `src/app/page.tsx` = หน้า `/`, `src/app/list/page.tsx` = หน้า `/list` — ทุกหน้าเข้าได้จาก URL แม้ไม่มีลิงก์ไปถึง |
| `layout.tsx` | โครงหน้าที่ใช้ร่วมกันทุกหน้า |
| Server Component | ทุก component ใน App Router เป็น Server Component โดยค่าเริ่มต้น — render บน server ส่ง HTML มาให้เบราว์เซอร์ **แต่ใช้ `useState` หรือ `onClick` ไม่ได้** (Step 2 จะเรียนวิธีเปลี่ยนเป็น Client Component ด้วย `"use client"`) |

### React / JSX

| แนวคิด | ตัวอย่าง |
|---|---|
| Component = ฟังก์ชันที่ return JSX | `function Header() { return <header>...</header> }` |
| `export default` / `import` | แยก component ไว้คนละไฟล์แล้วนำมาใช้ |
| ใช้ `className` แทน `class` | `<div className="flex">` |
| แทรกค่า JavaScript ด้วย `{ }` | `{product.name}` |
| คอมเมนต์ใน JSX | `{/* ข้อความ */}` |
| Props | `<ProductCard product={product} />` |
| แสดงรายการด้วย `.map()` + `key` | `products.map(p => <ProductCard key={p.id} ... />)` |

### Tailwind CSS — class ที่ใช้ในหน้านี้

| กลุ่ม | class | ความหมาย |
|---|---|---|
| Layout | `flex` `items-center` `justify-between` `gap-4` | จัดเรียงแนวนอน, กึ่งกลางแนวตั้ง, ดันชิดสองข้าง, ระยะห่างระหว่างลูก |
| | `flex-1` | ขยายเต็มพื้นที่ที่เหลือ (ดันปุ่มไปขวาสุด) |
| | `mx-auto` `max-w-2xl` `w-full` | กล่องกว้างไม่เกิน 672px อยู่กึ่งกลาง |
| ขนาด | `h-14 w-14` / `h-6 w-6` | สูง/กว้าง 56px / 24px (1 หน่วย = 4px) |
| ระยะห่าง | `p-4` `px-5` `py-4` `mt-5` `mb-2` | padding / margin (`x` = ซ้ายขวา, `y` = บนล่าง, `t` = บน, `b` = ล่าง) |
| ขอบ | `border` `border-b` `border-slate-200` | เส้นขอบรอบ / เฉพาะด้านล่าง / สีเทาอ่อน |
| มุมโค้ง | `rounded-xl` `rounded-2xl` `rounded-full` | โค้งน้อย → โค้งมาก → แคปซูล |
| สี | `bg-white` `bg-slate-50` `text-slate-500` `text-slate-900` | พื้นหลัง / สีตัวอักษร (ตัวเลขยิ่งมากยิ่งเข้ม) |
| ตัวอักษร | `text-sm` `text-lg` `font-semibold` | ขนาดเล็ก / ใหญ่ / ตัวหนา |
| สถานะ | `hover:bg-slate-50` | เปลี่ยนสีพื้นเมื่อเอาเมาส์ชี้ |

**แนวคิดการออกแบบแบบ Minimal**: ใช้สีน้อย (ขาว–เทา–ดำ), เส้นขอบบางแทนเงา, ใช้ระยะห่าง (whitespace) แบ่งส่วนแทนกรอบหนา ๆ

### lucide-react — ไอคอนแบบเส้น

```tsx
import { Mouse } from "lucide-react";

<Mouse className="h-6 w-6" strokeWidth={1.75} />
```

ค้นหาชื่อไอคอนได้ที่ <https://lucide.dev/icons> — ชื่อบนเว็บเป็น `kebab-case` (เช่น `shopping-cart`) เวลา import ให้เปลี่ยนเป็น `PascalCase` (`ShoppingCart`)

## 1.7 หน้าแรก `/` — การ์ดสินค้าแบบมีรูปภาพ

เปิด <http://localhost:3000/> จะเห็นสินค้า 8 รายการเป็นการ์ดมีรูป เรียงแบบ grid — ใช้ `Header` ตัวเดียวกับหน้า `/list`

| ไฟล์ | หน้าที่ |
|---|---|
| `src/app/page.tsx` | หน้าแรก `/` |
| `src/components/ProductImageCard.tsx` | การ์ดสินค้าแบบมีรูป |
| `src/data/products-with-image.ts` | ข้อมูลสินค้า + URL รูป |
| `src/types/product-with-image.ts` | type `ProductWithImage` (เพิ่ม `image`, `category`, `description`) |

ความรู้เพิ่มเติมในหน้านี้

- **`next/image`** — แสดงรูปแบบปรับขนาดและบีบอัดให้อัตโนมัติ
  ```tsx
  <div className="relative aspect-square">
    <Image src={product.image} alt={product.name} fill className="object-contain" />
  </div>
  ```
  `fill` ทำให้รูปขยายเต็มกล่องแม่ (กล่องแม่ต้องมี `relative`) และ `object-contain` ทำให้รูปไม่ถูกครอป
- **รูปจากโดเมนภายนอกต้องอนุญาตก่อน** ใน `next.config.ts` ไม่เช่นนั้นจะเกิด error
  ```ts
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "cdn.dummyjson.com", pathname: "/product-images/**" },
    ],
  },
  ```
- **Responsive grid** — `grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4`
  มือถือ 1 คอลัมน์ → จอ ≥ 640px 2 คอลัมน์ → จอ ≥ 1024px 4 คอลัมน์
- **`group` / `group-hover:`** — เมื่อเอาเมาส์ชี้ที่การ์ด (`group`) ให้รูปข้างในขยาย (`group-hover:scale-105`)
- **Object เป็นตารางค้นหาสี** — `categoryStyles[product.category]` เลือกสีป้ายตามหมวดหมู่ และใช้ `??` กำหนดสีสำรองเมื่อไม่พบ

## 1.8 แบบฝึกหัด

1. เพิ่มสินค้า **Headphones ราคา 1,200 บาท** ใช้ไอคอน `Headphones` (ต้องแก้ 3 ไฟล์: type, data, ProductCard)
2. เปลี่ยนชื่อร้านและโลโก้เป็นของตัวเอง
3. แสดงจำนวนสินค้าทั้งหมดต่อท้ายหัวข้อ เช่น `Product Components (3)` โดยใช้ `products.length`
4. ทำให้ราคาที่มากกว่า 1,000 บาท แสดงเป็นสีแดง (ใบ้: ใช้ ternary `condition ? "a" : "b"` ใน `className`)

## ➡️ Step ถัดไป

**Step 2: useState** — ทำให้ปุ่ม **Add to Cart** กดได้จริง และตัวเลขบนตะกร้าเพิ่มขึ้นทุกครั้งที่กด
