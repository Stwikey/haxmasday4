import { db } from "./index"
import { list } from "./schema"
import { eq, desc } from "drizzle-orm"

export function listPresents() {
  return db.select().from(list).orderBy(desc(list.id)).all()
}

export function createPresent(child_name: string, present: string, notes: string) {
  const res = db.insert(list).values({
    child_name,
    present,
    notes,
  }).run()

  return { id: Number(res.lastInsertRowid) }
}

export function deletePresent(id: number){
  const res = db.delete(list).where(eq(list.id, id)).run()
  return { changes: res.changes }
}






