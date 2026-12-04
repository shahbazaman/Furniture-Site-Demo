import { ApiError } from "../utils/apiError.js"

export function notFound(req, res, next) {
  next(new ApiError(404, `Route not found: ${req.method} ${req.originalUrl}`))
}

export function errorHandler(err, req, res, _next) {
  let statusCode = err.statusCode || 500
  let message = err.message || "Internal server error"
  let details = err.details

  if (err.name === "CastError") {
    statusCode = 400
    message = `Invalid identifier for ${err.path}.`
  } else if (err.code === 11000) {
    statusCode = 409
    const field = Object.keys(err.keyPattern || {})[0] || "field"
    message = `A record with this ${field} already exists.`
  } else if (err.name === "ValidationError") {
    statusCode = 400
    message = Object.values(err.errors)
      .map((e) => e.message)
      .join(" ")
  }

  const payload = { message }
  if (details) payload.details = details
  if (process.env.NODE_ENV !== "production" && statusCode >= 500) {
    payload.stack = err.stack
  }

  res.status(statusCode).json(payload)
}
