import { Router } from "express";
import { listRepositories, getRepositoryByIdController,createRepositoryController } from "../controllers/repositoryController.js";

const router = Router();

router.get("/repositories", listRepositories);
router.get("/repositories/:id", getRepositoryByIdController);
router.post("/repositories", createRepositoryController);

export default router;