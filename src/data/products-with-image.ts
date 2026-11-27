import type { ProductWithImage } from "@/types/product-with-image";

// รูปภาพจาก DummyJSON (https://dummyjson.com) — ต้องอนุญาตโดเมนไว้ใน next.config.ts
const IMG = "https://cdn.dummyjson.com/product-images";

export const productsWithImage: ProductWithImage[] = [
  {
    id: 1,
    name: "เสื้อยืดคอกลม",
    price: 290,
    image: `${IMG}/mens-shirts/gigabyte-aorus-men-tshirt/thumbnail.webp`,
    category: "เสื้อผ้า",
    description: "เสื้อยืดผ้าฝ้าย 100% ใส่สบาย",
  },
  {
    id: 2,
    name: "เสื้อเชิ้ตลายสก็อต",
    price: 690,
    image: `${IMG}/mens-shirts/man-plaid-shirt/thumbnail.webp`,
    category: "เสื้อผ้า",
    description: "ผ้าฝ้ายเนื้อนุ่ม ใส่ได้ทุกโอกาส",
  },
  {
    id: 3,
    name: "รองเท้าผ้าใบ",
    price: 1290,
    image: `${IMG}/mens-shoes/puma-future-rider-trainers/thumbnail.webp`,
    category: "รองเท้า",
    description: "น้ำหนักเบา เหมาะกับการเดินทั้งวัน",
  },
  {
    id: 4,
    name: "รองเท้าบาสหุ้มข้อ",
    price: 2490,
    image: `${IMG}/mens-shoes/nike-air-jordan-1-red-and-black/thumbnail.webp`,
    category: "รองเท้า",
    description: "หุ้มข้อกระชับ สีแดงตัดดำ",
  },
  {
    id: 5,
    name: "กระเป๋าถือ",
    price: 1990,
    image: `${IMG}/womens-bags/prada-women-bag/thumbnail.webp`,
    category: "กระเป๋า",
    description: "หนังแท้ ดีไซน์เรียบหรู",
  },
  {
    id: 6,
    name: "แว่นกันแดด",
    price: 590,
    image: `${IMG}/sunglasses/black-sun-glasses/thumbnail.webp`,
    category: "เครื่องประดับ",
    description: "กัน UV400 เลนส์ตัดแสง",
  },
  {
    id: 7,
    name: "นาฬิกาข้อมือ",
    price: 1890,
    image: `${IMG}/mens-watches/brown-leather-belt-watch/thumbnail.webp`,
    category: "เครื่องประดับ",
    description: "สายหนังสีน้ำตาล หน้าปัดคลาสสิก",
  },
  {
    id: 8,
    name: "เดรสสีเทา",
    price: 890,
    image: `${IMG}/tops/gray-dress/thumbnail.webp`,
    category: "เสื้อผ้า",
    description: "เนื้อผ้าพลิ้ว ใส่สบายทั้งวัน",
  },
];
