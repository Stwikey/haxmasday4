import { createPresent, deletePresent, listPresents } from "./db/queries"
import { Hono } from "hono"

const app = new Hono()
app.get("/", (c) => c.text("Santa's List! You can add and delete names off the list"))


app.get("/api/list", (c) => c.json(listPresents()))

app.post("/api/list", async (c) => {
  const body = await c.req.json().catch(() => null)
  const child_name = (body?.child_name ?? "").toString().trim()
  if (!child_name) return c.json({ error: "child name is required" }, 400)

  return c.json(createPresent(child_name), 201)
})

app.delete("/api/list/:id", (c) => {
  const id = Number(c.req.param("id"))
  if (!Number.isFinite(id)) return c.json({ error: "bad id" }, 400)

  const res = deletePresent(id)
  if (res.changes === 0) return c.json({ error: "not found" }, 404)

  return c.json({ ok: true })
})

const port = Number(process.env.PORT) || 3000

export default {
  port,
  fetch: app.fetch,
}
