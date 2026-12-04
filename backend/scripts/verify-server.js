import { MongoMemoryServer } from "mongodb-memory-server"

const mongod = await MongoMemoryServer.create()
process.env.MONGO_URI = mongod.getUri()
process.env.JWT_SECRET = "verify-secret-key-at-least-32-chars-long"
process.env.CLIENT_URL = "http://localhost:5173"
process.env.NODE_ENV = "test"
process.env.ADMIN_EMAIL = "admin@ruvari.test"
process.env.ADMIN_PASSWORD = "AdminTestPassword123!"

const { seedDatabase } = await import("./seed.js")
const { default: app } = await import("../server.js")

const seedResult = await seedDatabase()
console.log("Seeded in-memory MongoDB:", JSON.stringify(seedResult))

const server = app.listen(5050, () => {
  console.log("VERIFY_SERVER_READY http://localhost:5050")
})

process.on("SIGINT", async () => {
  server.close()
  await mongod.stop()
  process.exit(0)
})
