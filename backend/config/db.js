import dns from "dns"
import mongoose from "mongoose"

let cached = globalThis._ruvariMongoose
if (!cached) {
  cached = globalThis._ruvariMongoose = { conn: null, promise: null }
}

export async function connectDB() {
  if (cached.conn) return cached.conn

  const uri = process.env.MONGO_URI
  if (!uri) {
    throw new Error("MONGO_URI environment variable is not set.")
  }

  // Node on Windows can fail SRV lookups with ECONNREFUSED against loopback DNS.
  if (process.platform === "win32" && uri.startsWith("mongodb+srv://")) {
    dns.setServers(["8.8.8.8", "1.1.1.1"])
  }

  if (!cached.promise) {
    cached.promise = mongoose
      .connect(uri, {
        bufferCommands: false,
        serverSelectionTimeoutMS: 5000,
      })
      .then((m) => m)
  }

  try {
    cached.conn = await cached.promise
  } catch (err) {
    cached.promise = null
    throw err
  }
  return cached.conn
}
