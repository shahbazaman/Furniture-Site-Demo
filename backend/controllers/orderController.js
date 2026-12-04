import { Order } from "../models/Order.js"
import { Product } from "../models/Product.js"
import { SiteSettings } from "../models/SiteSettings.js"
import { ApiError } from "../utils/apiError.js"
import {
  createRazorpayOrder,
  isRazorpayConfigured,
  verifyRazorpaySignature,
} from "../services/payment.js"

export async function createOrder(req, res, next) {
  try {
    const settings = await SiteSettings.findOne({ key: "singleton" })
    if (!settings?.checkoutEnabled) {
      return next(
        new ApiError(400, "Online checkout is not enabled yet. Please submit an enquiry instead.")
      )
    }

    const { customerInfo, items, shipping } = req.body
    if (!Array.isArray(items) || items.length === 0) {
      return next(new ApiError(400, "Order must contain at least one item."))
    }

    const resolvedItems = []
    let totalAmount = 0

    for (const item of items) {
      const product = await Product.findById(item.product)
      if (!product || !product.active) {
        return next(new ApiError(400, "One or more selected products are unavailable."))
      }
      if (typeof product.price !== "number" || product.price <= 0) {
        return next(
          new ApiError(
            400,
            `${product.name} is priced on enquiry and cannot be checked out directly.`
          )
        )
      }
      const quantity = Math.max(1, parseInt(item.quantity, 10) || 1)
      const unitPrice = product.price
      totalAmount += unitPrice * quantity

      resolvedItems.push({
        product: product._id,
        name: product.name,
        slug: product.slug,
        selectedMaterial: item.selectedMaterial || "",
        selectedColour: item.selectedColour || "",
        selectedWood: item.selectedWood || "",
        quantity,
        unitPrice,
      })
    }

    const order = await Order.create({
      user: req.user?._id || null,
      customerInfo,
      items: resolvedItems,
      totalAmount,
      paymentStatus: "pending",
      orderStatus: "pending",
      shipping,
    })

    let razorpayOrder = null
    if (isRazorpayConfigured()) {
      razorpayOrder = await createRazorpayOrder({
        amountPaise: totalAmount * 100,
        receipt: order._id.toString(),
      })
      order.paymentDetails.razorpayOrderId = razorpayOrder.id
      await order.save()
    }

    res.status(201).json({
      order,
      razorpayOrder,
      razorpayKeyId: isRazorpayConfigured() ? process.env.RAZORPAY_KEY_ID : null,
    })
  } catch (err) {
    next(err)
  }
}

export async function verifyOrderPayment(req, res, next) {
  try {
    const { orderId, razorpayOrderId, razorpayPaymentId, razorpaySignature } = req.body
    const order = await Order.findById(orderId)
    if (!order) {
      return next(new ApiError(404, "Order not found."))
    }

    const valid = verifyRazorpaySignature({
      razorpayOrderId: razorpayOrderId || order.paymentDetails.razorpayOrderId,
      razorpayPaymentId,
      razorpaySignature,
    })

    if (!valid) {
      order.paymentStatus = "failed"
      await order.save()
      return next(new ApiError(400, "Payment verification failed."))
    }

    order.paymentStatus = "paid"
    order.orderStatus = "confirmed"
    order.paymentDetails = {
      razorpayOrderId: razorpayOrderId || order.paymentDetails.razorpayOrderId,
      razorpayPaymentId,
      razorpaySignature,
    }
    await order.save()

    res.json({ order })
  } catch (err) {
    next(err)
  }
}

export async function listOrders(req, res, next) {
  try {
    const orders = await Order.find()
      .populate("user", "name email")
      .sort({ createdAt: -1 })
    res.json({ orders })
  } catch (err) {
    next(err)
  }
}

export async function getOrder(req, res, next) {
  try {
    const order = await Order.findById(req.params.id).populate("user", "name email")
    if (!order) {
      return next(new ApiError(404, "Order not found."))
    }

    const isOwner = order.user && req.user && order.user._id.toString() === req.user._id.toString()
    if (req.user?.role !== "admin" && !isOwner) {
      return next(new ApiError(403, "Access denied."))
    }

    res.json({ order })
  } catch (err) {
    next(err)
  }
}

export async function updateOrderStatus(req, res, next) {
  try {
    const updates = {}
    if (req.body.orderStatus !== undefined) updates.orderStatus = req.body.orderStatus
    if (req.body.paymentStatus !== undefined) updates.paymentStatus = req.body.paymentStatus

    const order = await Order.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    })
    if (!order) {
      return next(new ApiError(404, "Order not found."))
    }
    res.json({ order })
  } catch (err) {
    next(err)
  }
}
