import { BrowserRouter, Routes, Route } from "react-router-dom";

import { AuthProvider, useAuth } from "./context/AuthContext";
import { NexusProvider } from "./context/NexusContext";

import Layout from "./components/Layout";

import Overview from "./pages/Overview";
import Projects from "./pages/Projects";
import Tasks from "./pages/Tasks";
import Calendar from "./pages/Calendar";
import Team from "./pages/Team";
import Auth from "./pages/Auth";

import "./App.css";

function AppRoutes() {
  const { user, loading } = useAuth();

  if (loading) {
    return <p className="auth-loading">Loading Nexus...</p>;
  }

  if (!user) {
    return <Auth />;
  }

  return (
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
  );
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;