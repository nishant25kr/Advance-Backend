import express from "express"
import { createClient } from "redis"

const app = express()
app.use(express.json())

const client = createClient()

client.on("error", (err) => console.error("Redis Error:", err))

await client.connect()

app.get("/", (req, res) => {
  res.json({ message: "Hello from server" })
})

app.post("/submit", async (req, res) => {
  const { problemId, userId, code, lang } = req.body

  if (!problemId || !userId || !code || !lang) {
    return res.status(400).json({ message: "Missing fields" })
  }

  await client.lPush(
    "submission",
    JSON.stringify({ problemId, userId, code, lang, time: Date.now() })
  )

  res.json({ message: "Code submitted successfully" })
})

app.listen(6969, () => {
  console.log("🚀 Server started on port 6969")
})
