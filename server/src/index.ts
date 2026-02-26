import "dotenv/config";
import express from "express";
import charactersRouter from "./routes/characters.route.ts";
import authRouter from "./routes/auth.route.ts";
import cors from "cors";

const app = express();


app.use(cors({
  origin: process.env.FRONTEND_URL || "http://localhost:5173",
  credentials: true,
}));
app.use(express.json());

app.use("/api/characters", charactersRouter);
app.use("/api", authRouter);

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`API escuchando en puerto ${PORT}`);
});

export default app;