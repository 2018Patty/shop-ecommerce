// โครงสร้างข้อมูลสินค้าแบบมีรูปภาพ (ใช้ในหน้า /products)
export type ProductWithImage = {
  id: number;
  name: string;
  price: number;
  image: string; // URL ของรูปสินค้า
  category: string;
  description: string;
};
