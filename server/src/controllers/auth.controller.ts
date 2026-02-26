import type { Request, Response } from "express";
import { loginService } from "../services/auth.service.ts";

export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body;

  try {
    const result = await loginService(email, password);
    res.json(result);
  } catch (err: any) {
    if (err.message === "INVALID_CREDENTIALS") {
      return res.status(401).json({ message: "Credenciales inválidas" });
    }

    console.error(err);
    res.status(500).json({ message: "Error interno" });
  }
};