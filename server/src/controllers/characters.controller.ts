import type { Request, Response } from "express";
import * as charactersService from "../services/characters.service.ts";

export const getAll = async (_req: Request, res: Response) => {
  try {
    const data = await charactersService.getAll();
    return res.status(200).json(data);
  } catch (error) {
    console.error("getAll error:", error);
    return res.status(500).json({ message: "Error al obtener personajes" });
  }
};

// ── GET /api/characters/:id ────────────────────────
export const getById = async (
  req: Request<{ id: string }>,
  res: Response
) => {
  try {
    const { id } = req.params;

    if (!id || isNaN(Number(id))) {
      return res.status(400).json({ message: "ID inválido" });
    }

    const character = await charactersService.getById(id);

    if (!character) {
      return res.status(404).json({ message: "Personaje no encontrado" });
    }

    return res.status(200).json(character);
  } catch (error) {
    console.error("getById error:", error);
    return res.status(500).json({ message: "Error al obtener el personaje" });
  }
};

// ── POST /api/characters ───────────────────────────
// export const createCharacter = async (req: Request, res: Response) => {
//   try {
//     const { name } = req.body;

//     if (!name) {
//       return res.status(400).json({ message: "El campo 'name' es obligatorio" });
//     }

//     const result = await charactersService.create(req.body);
//     return res.status(201).json(result[0]);
//   } catch (error) {
//     console.error("createCharacter error:", error);
//     return res.status(500).json({ message: "Error al crear el personaje" });
//   }
// };

// ── PUT /api/characters/:id ────────────────────────
// export const updateCharacter = async (
//   req: Request<{ id: string }>,
//   res: Response
// ) => {
//   try {
//     const { id } = req.params;

//     if (!id || isNaN(Number(id))) {
//       return res.status(400).json({ message: "ID inválido" });
//     }

//     const result = await charactersService.update(id, req.body);

//     if (!result.length) {
//       return res.status(404).json({ message: "Personaje no encontrado" });
//     }

//     return res.status(200).json(result[0]);
//   } catch (error) {
//     console.error("updateCharacter error:", error);
//     return res.status(500).json({ message: "Error al actualizar el personaje" });
//   }
// };

// ── DELETE /api/characters/:id ─────────────────────
// export const deleteCharacter = async (
//   req: Request<{ id: string }>,
//   res: Response
// ) => {
//   try {
//     const { id } = req.params;

//     if (!id || isNaN(Number(id))) {
//       return res.status(400).json({ message: "ID inválido" });
//     }

//     await charactersService.remove(id);
//     return res.status(204).send();
//   } catch (error) {
//     console.error("deleteCharacter error:", error);
//     return res.status(500).json({ message: "Error al eliminar el personaje" });
//   }
// };