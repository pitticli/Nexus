import { createContext, useContext, useState } from "react";

import initialTasks from "../data/tasks";
import initialProjects from "../data/projects";

const NexusContext = createContext();

export function NexusProvider({ children }) {
  const [tasks, setTasks] = useState(initialTasks);
  const [projects, setProjects] = useState(initialProjects);

  return (
    <NexusContext.Provider
      value={{
        tasks,
        setTasks,
        projects,
        setProjects,
      }}
    >
      {children}
    </NexusContext.Provider>
  );
}

export function useNexus() {
  return useContext(NexusContext);
}