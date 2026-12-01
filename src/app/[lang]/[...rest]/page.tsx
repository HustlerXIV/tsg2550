import { notFound } from "next/navigation";

// path ที่ไม่มีอยู่จริง (เช่น /en/xyz) → แสดง [lang]/not-found.tsx ภายใต้ layout ของภาษานั้น
export default function CatchAll() {
  notFound();
}
