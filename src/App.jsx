import { NexusProvider } from "./context/NexusContext";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Layout from "./components/Layout";

import Overview from "./pages/Overview";
import Projects from "./pages/Projects";
import Tasks from "./pages/Tasks";
import Calendar from "./pages/Calendar";
import Team from "./pages/Team";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <NexusProvider>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Overview />} />
            <Route path="projects" element={<Projects />} />
            <Route path="tasks" element={<Tasks />} />
            <Route path="calendar" element={<Calendar />} />
            <Route path="team" element={<Team />} />
          </Route>
        </Routes>
      </NexusProvider>
    </BrowserRouter>
  );
}

export default App;