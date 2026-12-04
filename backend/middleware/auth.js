import jwt from "jsonwebtoken"
import { User } from "../models/User.js"
import { ApiError } from "../utils/apiError.js"

function extractToken(req) {
  const header = req.headers.authorization || ""
  if (header.startsWith("Bearer ")) {
    return header.slice(7).trim()
  }
  return null
}

export async function protect(req, res, next) {
  try {
    const token = extractToken(req)
    if (!token) {
      return next(new ApiError(401, "Authentication required."))
    }

    const secret = process.env.JWT_SECRET
    if (!secret) {
      return next(new ApiError(500, "Server authentication configuration error."))
    }

    const decoded = jwt.verify(token, secret)
    const user = await User.findById(decoded.id).select("-passwordHash")
    if (!user) {
      return next(new ApiError(401, "Account not found."))
    }

    req.user = user
    next()
  } catch (err) {
    if (err.name === "JsonWebTokenError" || err.name === "TokenExpiredError") {
      return next(new ApiError(401, "Invalid or expired token."))
    }
    next(err)
  }
}

export async function optionalAuth(req, res, next) {
  try {
    const token = extractToken(req)
    if (!token || !process.env.JWT_SECRET) {
      return next()
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    const user = await User.findById(decoded.id).select("-passwordHash")
    if (user) {
      req.user = user
    }
    next()
  } catch {
    next()
  }
}
