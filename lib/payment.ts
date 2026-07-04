import pool from "./db";

export interface CreatePaymentData {
  application_name: string;
  product_name: string;
  reference_id: string;
  amount: number;
  currency: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  success_url: string;
  failure_url: string;
  metadata?: any;
  razorpay_order_id: string;
}

export async function createPayment(data: CreatePaymentData) {
  const query = `
    INSERT INTO payments (
      application_name,
      product_name,
      reference_id,
      amount,
      currency,
      customer_name,
      customer_email,
      customer_phone,
      status,
      razorpay_order_id,
      success_url,
      failure_url,
      metadata
    )
    VALUES (
      $1,$2,$3,$4,$5,$6,$7,$8,
      'PENDING',
      $9,$10,$11,$12
    )
    RETURNING *;
  `;

  const values = [
    data.application_name,
    data.product_name,
    data.reference_id,
    data.amount,
    data.currency,
    data.customer_name,
    data.customer_email,
    data.customer_phone,
    data.razorpay_order_id,
    data.success_url,
    data.failure_url,
    JSON.stringify(data.metadata || {}),
  ];

  const result = await pool.query(query, values);

  return result.rows[0];
}

export async function getPayment(id: string) {
  const result = await pool.query(
    `SELECT * FROM payments WHERE id = $1 LIMIT 1`,
    [id]
  );

  return result.rows[0] || null;
}

export async function getPaymentByOrderId(orderId: string) {
  const result = await pool.query(
    `SELECT * FROM payments WHERE razorpay_order_id = $1 LIMIT 1`,
    [orderId]
  );

  return result.rows[0] || null;
}

export async function updatePaymentStatus(
  id: string,
  status: string,
  razorpayPaymentId: string
) {
  const result = await pool.query(
    `
    UPDATE payments
    SET
      status = $1,
      razorpay_payment_id = $2,
      updated_at = NOW()
    WHERE id = $3
    RETURNING *;
    `,
    [status, razorpayPaymentId, id]
  );

  return result.rows[0];
}

export async function getPayments(limit = 50) {
  const result = await pool.query(
    `
    SELECT *
    FROM payments
    ORDER BY created_at DESC
    LIMIT $1
    `,
    [limit]
  );

  return result.rows;
}