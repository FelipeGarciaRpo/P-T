import { Router } from "express";
import * as controller from "../controllers/characters.controller.ts";
import { authenticateJWT } from "../middlewares/auth.middleware.ts";
import { requireAdmin } from "../middlewares/admin.middleware.ts";

const router = Router();


router.get("/", controller.getAll);         // Todos los personajes
router.get("/:id", controller.getById);      // Personaje por ID

// router.post(
//   "/",
//   // authenticateJWT,
//   // requireAdmin,
//   controller.createCharacter
// );

// router.put(
//   "/:id",
//   authenticateJWT,
//   requireAdmin,
//   controller.updateCharacter
// );

// router.delete(
//   "/:id",
//   authenticateJWT,
//   requireAdmin,
//   controller.deleteCharacter
// );

export default router;