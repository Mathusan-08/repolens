import type { Request, Response } from "express";
import { getRepositories, getRepositoryById,createRepository } from "../services/repositoryService.js";

function listRepositories(_req: Request, res: Response): void {
  const repositories = getRepositories();
  res.json(repositories);
}

function getRepositoryByIdController(req: Request, res: Response): void {
  const id: number = Number(req.params.id);
  
  if(!Number.isSafeInteger(id) || id <= 0) {
    res.status(400).json({ error: "Invalid repository ID" });
    return;
  }

  const repository = getRepositoryById(id);
  if (!repository) {
    res.status(404).json({ error: "Repository not found" });
    return;
  }
  res.status(200).json(repository);
}

function createRepositoryController(req: Request, res: Response): void {
    let name = req.body?.name;
    if(!name) {
      res.status(400).json({ error: "Repository name is required" });
      return;
    }
    if(typeof name !== "string" || name.trim().length === 0) {
      res.status(400).json({ error: "Invalid repository name" });
      return;
    }

    const newRepository = createRepository(name.trim());
    res.status(201).json(newRepository);
}

export { listRepositories, getRepositoryByIdController, createRepositoryController };