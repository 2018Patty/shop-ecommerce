// โครงสร้างข้อมูลสินค้า 1 ชิ้น
export type Product = {
  id: number;
  name: string;
  price: number;
  icon: "mouse" | "keyboard" | "monitor"; // ชื่อไอคอนที่จะแสดง
};
