import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";

function Layout() {
  return (
    <div className="app">
      <Sidebar />

      <main className="dashboard">
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;