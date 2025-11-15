import express from "express";
import cors from "cors";
import damageRoutes from "../routes/damageRoutes.js";

const app = express();

app.use(
  cors({
    origin: "http://localhost:5174", // your Vite frontend
  })
);

app.use(express.json());

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

// Damage detection route
app.use("/api", damageRoutes);

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`🚀 Backend running at http://localhost:${PORT}`);
});
