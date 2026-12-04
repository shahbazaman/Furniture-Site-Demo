import crypto from "crypto"
import { ApiError } from "../utils/apiError.js"

export function isRazorpayConfigured() {
  return Boolean(process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET)
}

export async function createRazorpayOrder({ amountPaise, receipt }) {
  if (!isRazorpayConfigured()) {
    throw new ApiError(503, "Payment gateway is not configured on the server.")
  }

  const credentials = Buffer.from(
    `${process.env.RAZORPAY_KEY_ID}:${process.env.RAZORPAY_KEY_SECRET}`
  ).toString("base64")

  const response = await fetch("https://api.razorpay.com/v1/orders", {
    method: "POST",
    headers: {
      Authorization: `Basic ${credentials}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      amount: Math.round(amountPaise),
      currency: "INR",
      receipt,
    }),
  })

  if (!response.ok) {
    const text = await response.text()
    throw new ApiError(502, `Payment gateway error: ${text}`)
  }

  return response.json()
}

export function verifyRazorpaySignature({ razorpayOrderId, razorpayPaymentId, razorpaySignature }) {
  if (!isRazorpayConfigured()) {
    throw new ApiError(503, "Payment gateway is not configured on the server.")
  }
  if (!razorpayOrderId || !razorpayPaymentId || !razorpaySignature) {
    return false
  }
  const expected = crypto
    .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
    .update(`${razorpayOrderId}|${razorpayPaymentId}`)
    .digest("hex")

  const a = Buffer.from(expected)
  const b = Buffer.from(String(razorpaySignature))
  if (a.length !== b.length) return false
  return crypto.timingSafeEqual(a, b)
}
