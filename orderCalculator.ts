
// ขั้นตอนที่ 1 กำหนดประเภทการชำระเงิน
type PaymentType = 'CASH' | 'PROMPTPAY' | 'CREDIT_CARD';

// ขั้นตอนที่ 2 สร้าง Interface สำหรับรับข้อมูลสินค้า
interface OrderItemInput {
  name: string;
  price: number;
  quantity: number;
}

// ขั้นตอนที่ 3 สร้าง Interface สำหรับผลลัพธ์
interface OrderCalculationResult {
  subtotal: number;
  discount: number;
  total: number;
  paymentType: PaymentType;
}

// ขั้นตอนที่ 4 สร้างฟังก์ชันคำนวณคำสั่งซื้อ
function calculateOrder(
  items: OrderItemInput[],
  paymentType: PaymentType
): OrderCalculationResult {

  // ตรวจสอบว่ามีสินค้าหรือไม่
  if (!Array.isArray(items) || items.length === 0) {
    throw new Error('Order must contain at least one item');
  }

  // ตรวจสอบวิธีชำระเงิน
  const validPayments: PaymentType[] = [
    'CASH',
    'PROMPTPAY',
    'CREDIT_CARD'
  ];

  if (!validPayments.includes(paymentType)) {
    throw new Error('Invalid payment type');
  }

  // คำนวณราคารวมสินค้า
  let subtotal = 0;

  for (const item of items) {

    // ตรวจสอบชื่อสินค้า
    if (!item.name || item.name.trim() === '') {
      throw new Error('Product name is required');
    }

    // ตรวจสอบราคา
    if (!Number.isFinite(item.price) || item.price <= 0) {
      throw new Error('Invalid product price');
    }

    // ตรวจสอบจำนวนสินค้า
    if (!Number.isInteger(item.quantity) || item.quantity <= 0) {
      throw new Error('Invalid product quantity');
    }

    subtotal += item.price * item.quantity;
  }

  // คำนวณส่วนลด 10% เมื่อซื้อครบ 1,000 บาท
  const discount = subtotal >= 1000 ? subtotal * 0.10 : 0;

  // คำนวณยอดสุทธิ
  const total = subtotal - discount;

  return {
    subtotal,
    discount,
    total,
    paymentType
  };
}

// ทดลองเรียกใช้งาน
const order = calculateOrder(
  [
    { name: 'Coffee', price: 100, quantity: 2 },
    { name: 'Cake', price: 150, quantity: 2 },
    { name: 'Milk', price: 200, quantity: 3 }
  ],
  'PROMPTPAY'
);

console.log('Order Result:', order);
