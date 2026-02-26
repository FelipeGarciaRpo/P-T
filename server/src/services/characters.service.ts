import { db } from "../db/db.ts";               // conexión Drizzle
import { characters } from "../db/schema.ts";
import { eq } from "drizzle-orm";                // operador correcto

// Obtener todos los personajes
interface CharacterData {
  name: string;
  description?: string;
  imageUrls?: string[];
  comicsCount?: number;
  seriesCount?: number;
}

// ── Obtener todos ──────────────────────────────────
export const getAll = () =>
  db.select().from(characters);

// ── Obtener por ID ─────────────────────────────────
export const getById = (id: string) =>
  db
    .select()
    .from(characters)
    .where(eq(characters.id, Number(id)))
    .then((res) => res[0] ?? null);

// ── Crear ──────────────────────────────────────────
// export const create = (data: any) => {
//   // Eliminamos el id para que Postgres lo genere solo (serial)
//   const { id, modified, ...rest } = data;

//   return db
//     .insert(characters)
//     .values(rest as CharacterData)
//     .returning();
// };

// // ── Actualizar ─────────────────────────────────────
// export const update = (id: string, data: any) => {
//   // Tampoco dejamos que el cliente pise el id ni el modified
//   const { id: _id, modified, ...rest } = data;

//   return db
//     .update(characters)
//     .set(rest)
//     .where(eq(characters.id, Number(id)))
//     .returning();
// };

// // ── Eliminar ───────────────────────────────────────
// export const remove = (id: string) =>
//   db
//     .delete(characters)
//     .where(eq(characters.id, Number(id)));