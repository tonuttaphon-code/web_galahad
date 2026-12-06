// ข้อมูลกลางของเว็บ แก้ที่นี่ที่เดียว ทุกหน้าจะเปลี่ยนตาม
export const SITE = {
  name: 'ปุ๋ยกาลาฮัด Galahad',
  brand: 'Galahad',
  url: 'https://galahadfertilizer.com',
  tagline: 'ปุ๋ยสำหรับปลูกพืชไร้ดินโดยเฉพาะ',
  description:
    'ปุ๋ยกาลาฮัด (Galahad) แบรนด์ปุ๋ยที่ทำเพื่อการปลูกพืชไร้ดินเท่านั้น ทั้งไฮโดรโปนิกส์และวัสดุปลูก ปุ๋ย AB สูตรผักใบ ใช้ A และ B อย่างละ 0.7 cc ต่อน้ำ 1 ลิตร มีทะเบียนกรมวิชาการเกษตร',
  lineId: '@galahad',
  lineAddUrl: 'https://line.me/R/ti/p/@galahad',
  phone: '098-829-4468',
  phoneIntl: '+66988294468',
  facebook: 'https://www.facebook.com/galahadfertilizer',
  shopee: 'https://shopee.co.th/product/51241953/51206079107',
  lazada: 'https://www.lazada.co.th/products/pdp-i16226932230-s127434651415.html',
  registrations: ['รส.2111247/2568', 'รส.2111125/2568'],
  dosePerLitre: 0.7, // cc ของ A และ B อย่างละเท่านี้ ต่อน้ำ 1 ลิตร
  phRange: '5.8–6.2',
};

/** ลิงก์เปิดแชต LINE OA พร้อมข้อความที่พิมพ์ไว้ให้ */
export function lineMessageUrl(text: string) {
  return `https://line.me/R/oaMessage/${encodeURIComponent(SITE.lineId)}/?${encodeURIComponent(text)}`;
}

export type Variant = {
  sku: string;
  name: string;
  litresEach: number; // ปริมาตรของขวด A และ B อย่างละกี่ลิตร
  price: number; // บาท
  note?: string;
};

export const PRODUCT = {
  slug: 'galahad-ab-leafy',
  name: 'ปุ๋ย AB กาลาฮัด สูตรผักใบ (MT A + MT B)',
  shortName: 'ปุ๋ย AB สูตรผักใบ',
  image: '/img/galahad-ab-pair-v2.webp',
  imagePng: '/img/galahad-ab-pair-v2.png',
  summary:
    'ปุ๋ยน้ำเข้มข้น 2 ขวด A และ B สำหรับปลูกผักใบแบบไฮโดรโปนิกส์ ใช้อย่างละ 0.7 cc ต่อน้ำ 1 ลิตร ละลายใส ตวงง่าย ไม่ต้องชั่งหรือละลายผงเอง',
  variants: [
    { sku: 'GLH-AB-1L', name: 'ชุด A+B ขนาด 1 ลิตร', litresEach: 1, price: 190 },
    { sku: 'GLH-AB-1L-SQ', name: 'ชุด A+B 1 ลิตร ขวดบีบมีช่องตวง', litresEach: 1, price: 289 },
    { sku: 'GLH-AB-5L', name: 'ชุด A+B ขนาด 5 ลิตร', litresEach: 5, price: 850 },
  ] as Variant[],
};

/** น้ำที่ผสมได้ต่อชุด (ลิตร) */
export const waterPerSet = (v: Variant) => Math.floor((v.litresEach * 1000) / SITE.dosePerLitre);
/** ค่าปุ๋ยต่อน้ำ 1 ลิตร (บาท) */
export const costPerLitre = (v: Variant) => v.price / ((v.litresEach * 1000) / SITE.dosePerLitre);

export const CROPS = [
  { name: 'ผักสลัด', en: 'Lettuce', img: '/img/crop-lettuce-v1.webp' },
  { name: 'กรีนโอ๊ค', en: 'Green oak', img: '/img/crop-green-oak-v1.webp' },
  { name: 'เรดโอ๊ค', en: 'Red oak', img: '/img/crop-red-oak-v1.webp' },
  { name: 'คะน้า', en: 'Chinese kale', img: '/img/crop-kana-v1.webp' },
  { name: 'ขึ้นฉ่าย', en: 'Celery', img: '/img/crop-celery-v1.webp' },
  { name: 'ไข่ผำ', en: 'Wolffia', img: '/img/crop-wolffia-v1.webp' },
];

export const FAQ: { q: string; a: string }[] = [
  {
    q: 'ปุ๋ยกาลาฮัดผสมยังไง?',
    a: 'เติมน้ำสะอาดลงถังก่อน ใส่ปุ๋ย A 0.7 cc ต่อน้ำ 1 ลิตร คนให้ละลาย แล้วจึงใส่ปุ๋ย B 0.7 cc ต่อน้ำ 1 ลิตร คนอีกครั้ง ห้ามเทปุ๋ย A กับ B ผสมกันตรงๆ ก่อนลงน้ำ',
  },
  {
    q: 'น้ำ 100 ลิตร ใช้ปุ๋ยเท่าไร?',
    a: 'ใช้ปุ๋ย A 70 cc และปุ๋ย B 70 cc ลองใช้เครื่องคำนวณบนเว็บนี้เพื่อคิดตามขนาดถังของคุณได้',
  },
  {
    q: 'ปุ๋ย 1 ชุดใช้ได้กี่ลิตร?',
    a: 'ชุด 1 ลิตร (A และ B อย่างละ 1 ลิตร) ผสมน้ำได้ประมาณ 1,428 ลิตร ส่วนชุด 5 ลิตร ผสมน้ำได้ประมาณ 7,142 ลิตร',
  },
  {
    q: 'ควรคุม pH เท่าไร?',
    a: 'แนะนำให้คุม pH ของน้ำปุ๋ยไว้ที่ 5.8–6.2 สำหรับผักใบไฮโดรโปนิกส์',
  },
  {
    q: 'ใช้กับผักอะไรได้บ้าง?',
    a: 'สูตรนี้ทำมาสำหรับผักใบ เช่น ผักสลัด กรีนโอ๊ค เรดโอ๊ค คะน้า ขึ้นฉ่าย และไข่ผำ ใช้ได้ทั้งระบบกล่องโฟม ระบบราง NFT และระบบ Ebb & Flow',
  },
  {
    q: 'ใช้กับดินได้ไหม?',
    a: 'กาลาฮัดออกแบบมาสำหรับการปลูกพืชไร้ดินเท่านั้น คือไฮโดรโปนิกส์และวัสดุปลูก ไม่แนะนำให้ใช้แทนปุ๋ยสำหรับดิน',
  },
  {
    q: 'ปุ๋ยมีทะเบียนไหม?',
    a: 'มีทะเบียนกับกรมวิชาการเกษตร เลขที่ รส.2111247/2568 และ รส.2111125/2568',
  },
  {
    q: 'สั่งซื้อได้ที่ไหน?',
    a: 'สั่งผ่าน LINE @galahad ได้โดยตรง หรือสั่งผ่าน Shopee และ Lazada ร้านปุ๋ยกาลาฮัด',
  },
];
