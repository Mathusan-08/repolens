import express from "express";
import healthRoutes from "./routes/healthRoutes.js";
import repositoryRoutes from "./routes/repositoryRoutes.js";

const app = express();

app.use(express.json());

app.use("/api", healthRoutes);
app.use("/api", repositoryRoutes);

export default app;