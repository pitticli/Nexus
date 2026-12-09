import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import { useAuth } from "../context/AuthContext";
import { supabase } from "../lib/supabaseClient";

function Layout() {
  const { user } = useAuth();

  async function handleSignOut() {
    const { error } = await supabase.auth.signOut();

    if (error) {
      console.error("Sign out error:", error.message);
    }
  }

  return (
    <div className="app">
      <Sidebar />

      <main className="dashboard">
        <div className="session-bar">
          <span>{user?.email}</span>
          <button onClick={handleSignOut}>
            Sign out
          </button>
        </div>

        <Outlet />
      </main>
    </div>
  );
}

export default Layout;