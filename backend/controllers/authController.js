import bcrypt from "bcryptjs"
import { User } from "../models/User.js"
import { generateToken } from "../utils/generateToken.js"
import { ApiError } from "../utils/apiError.js"

function sanitizeUser(user) {
  return {
    _id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    createdAt: user.createdAt,
  }
}

export async function register(req, res, next) {
  try {
    const { name, email, password } = req.body
    const normalizedEmail = String(email).toLowerCase().trim()

    const existing = await User.findOne({ email: normalizedEmail })
    if (existing) {
      return next(new ApiError(409, "An account with this email already exists."))
    }

    const passwordHash = await bcrypt.hash(password, 10)
    const user = await User.create({
      name: String(name).trim(),
      email: normalizedEmail,
      passwordHash,
      role: "user",
    })

    const token = generateToken(user)
    res.status(201).json({ token, user: sanitizeUser(user) })
  } catch (err) {
    next(err)
  }
}

export async function login(req, res, next) {
  try {
    const { email, password } = req.body
    const normalizedEmail = String(email).toLowerCase().trim()

    const user = await User.findOne({ email: normalizedEmail }).select("+passwordHash")
    if (!user) {
      return next(new ApiError(401, "Invalid email or password."))
    }

    const valid = await bcrypt.compare(password, user.passwordHash)
    if (!valid) {
      return next(new ApiError(401, "Invalid email or password."))
    }

    const token = generateToken(user)
    res.json({ token, user: sanitizeUser(user) })
  } catch (err) {
    next(err)
  }
}

export async function me(req, res) {
  res.json({ user: sanitizeUser(req.user) })
}
