//initializations
type Repository = {
  id: number;
  name: string;
  status:"pending" | "completed" | "failed";
}

let nextId = 3;

const repositories: Repository[] = [{ id: 1, name: "pizza-builder", status: "completed" },
    {id:2, name:"sample-api", status:"pending"},];

//functions
function getRepositories(): Repository[] {
  return repositories;
}

function getRepositoryById(id: number): Repository | undefined {
  return repositories.find((repo) => repo.id === id);
}

function createRepository(name: string): Repository {
  const newRepository: Repository = {
    id: nextId  ++,
    status: "pending",
    name
  };  
  repositories.push(newRepository);
  return newRepository;
  }

//Exports
export { getRepositories, getRepositoryById, createRepository };
export type { Repository };
