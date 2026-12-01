# Deploy — tsg2550.com บน Vercel

## ขั้นที่ 0 — เอา Cloudflare Worker ออกก่อน (ห้ามข้าม)

ตอนนี้ `tsg2550.com` ถูก Worker จับอยู่ **Worker route ทำงานก่อน DNS เสมอ**
ถ้าแก้ A record อย่างเดียวโดยไม่ถอด Worker ออก traffic จะยังวิ่งเข้า Worker เหมือนเดิม

Cloudflare → **Compute (Workers) → Workers & Pages** → เลือก worker ที่ใช้โดเมนนี้
→ **Settings → Domains & Routes** → ลบรายการที่เป็น `tsg2550.com`

- ถ้าเป็น **Custom Domain**: Cloudflare ล็อก DNS record ไว้ ต้องลบตรงนี้ก่อนถึงจะแก้ในหน้า DNS ได้
- ถ้าเป็น **Route** (เช่น `tsg2550.com/*`): ลบทิ้งได้เลย

---

## ขั้นที่ 1 — เพิ่มโดเมนใน Vercel

Vercel → เลือกโปรเจกต์ → **Settings → Domains → Add Domain**

เพิ่มทั้งสองตัว:

- `tsg2550.com`
- `www.tsg2550.com`

Vercel จะแสดงค่า DNS ที่ต้องใช้ **ให้ก๊อปจากหน้าจอนั้น** อย่าใช้ค่าจากบล็อกหรือบทความเก่า
ปัจจุบัน CNAME ของ subdomain เป็นค่าเฉพาะโปรเจกต์ (เช่น `d1d4fc829fe7bc7c.vercel-dns-017.com`)
ไม่ใช่ `cname.vercel-dns.com` แบบสมัยก่อนแล้ว

---

## ขั้นที่ 2 — ตั้ง DNS ที่ Cloudflare

Cloudflare → **DNS → Records** ลบ record เดิมของ `@` และ `www` แล้วเพิ่ม:

| Type | Name | Value | Proxy |
|---|---|---|---|
| A | `@` | `76.76.21.21` (หรือค่าที่ Vercel แสดง) | **DNS only** (เมฆเทา) |
| CNAME | `www` | **ค่าที่ Vercel แสดงในหน้า Domains** | **DNS only** (เมฆเทา) |

### ทำไมต้องเมฆเทา

Vercel เป็น CDN + ออก SSL ให้อยู่แล้ว การเปิดเมฆส้มคือซ้อน CDN สองชั้น ผลคือ:

- Vercel ออก certificate ไม่ผ่าน (ตรวจสอบโดเมนไม่ได้)
- ถ้า Cloudflare SSL mode เป็น Flexible จะเกิด redirect วนไม่จบ
- cache สองชั้นทำให้ deploy ใหม่แล้วเว็บไม่อัปเดต แก้ยาก

ถ้าจำเป็นต้องใช้ฟีเจอร์ Cloudflare (WAF/Bot) ค่อยเปิดเมฆส้มทีหลัง **หลังจาก Vercel ออก cert สำเร็จแล้ว**
และต้องตั้ง SSL/TLS mode เป็น **Full (strict)** เท่านั้น

---

## ขั้นที่ 3 — ตรวจ

```bash
dig +short tsg2550.com          # ควรได้ 76.76.21.21
dig +short www.tsg2550.com      # ควรได้ค่า CNAME ของ Vercel
```

กลับไปที่ Vercel → Settings → Domains ต้องขึ้น **Valid Configuration** และมีไอคอนแม่กุญแจ
ปกติใช้เวลาไม่กี่นาที ถ้าเกิน 30 นาทีให้เช็คว่าถอด Worker ครบหรือยัง

เสร็จแล้วเปิด `https://tsg2550.com` ได้เลย

---

## หมายเหตุโปรเจกต์

- Vercel รู้จัก Next.js อัตโนมัติ ไม่ต้องตั้ง build command หรือ output directory
- ตรวจว่า **Install Command** ใช้ pnpm (Vercel อ่านจาก `packageManager` ใน package.json ให้เอง)
- ไม่ต้องใช้ Dockerfile / nginx / port 4187 อีกแล้ว (ย้ายไป `_to_delete/old-deploy/` แล้ว)
- `output: "standalone"` ใน `next.config.ts` ไม่จำเป็นบน Vercel แต่ทิ้งไว้ก็ไม่เสียหาย
  — ถ้าจะกลับไป self-host ด้วย Docker ในอนาคตยังใช้ได้

## ถ้ายังไม่ได้ต่อ Git

โฟลเดอร์นี้ยังไม่ได้ init git — Vercel deploy ได้สองทาง:

```bash
# ทาง A: ต่อ GitHub (แนะนำ — push แล้ว deploy อัตโนมัติ)
git init && git add -A && git commit -m "init"
# สร้าง repo บน GitHub แล้ว push → Import Project ใน Vercel

# ทาง B: deploy ตรงจากเครื่อง
npx vercel --prod
```
