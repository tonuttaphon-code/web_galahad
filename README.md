# galahad-web

เว็บไซต์ปุ๋ยกาลาฮัด https://galahadfertilizer.com ใช้โค้ดชุดเดียวทั้งเว็บและ LINE LIFF

- Astro (static) + Cloudflare Workers Static Assets (`wrangler.jsonc`)
- แก้ราคา ทะเบียน คำถาม พืช ที่ `src/data/site.ts` ไฟล์เดียว
- LIFF: ตั้งตัวแปร `PUBLIC_LIFF_ID` ตอน build เมื่อสร้าง LIFF app แล้ว (ถ้าไม่ตั้ง เว็บก็ทำงานปกติ)

## คำสั่ง
```
npm install
npm run dev      # http://localhost:4321
npm run build    # ได้ไฟล์ใน dist/
npx wrangler deploy
```

## Cloudflare (Workers Builds)
Build command `npm run build` · Deploy command `npx wrangler deploy` · Node 22

## ยังต้องทำ
- ผลตรวจโลหะหนัก (รอไฟล์) ยังไม่ใส่คำว่า "ปลอดภัยจากโลหะหนัก"
- ยืนยันชื่อและราคาแต่ละขนาดใน `PRODUCT.variants`
- ตั้ง LIFF ID, Google Search Console, Bing Webmaster, Merchant Center
