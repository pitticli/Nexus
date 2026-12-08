
import { NavLink } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import nexusLogo from "../assets/nexus-white.svg";

import {
  faHouse,
  faDiagramProject,
  faListCheck,
  faCalendar,
  faUserGroup,
  faBell,
  faGear,
} from "@fortawesome/free-solid-svg-icons";

function Sidebar() {
  return (
    <aside className="sidebar">

      {/* Brand */}
      <div className="sidebar-brand">
        <img src={nexusLogo} alt="Nexus" className="sidebar-logo" />
        <span>«</span>
      </div>

      {/* Workspace navigation */}
      <div className="sidebar-section">
        <p className="sidebar-section-title">
          Workspace
        </p>

        <nav>
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `sidebar-link ${isActive ? "active" : ""}`
            }
          >
            <FontAwesomeIcon icon={faHouse} className="sidebar-icon" />
            <span>Overview</span>
          </NavLink>

          <NavLink
            to="/projects"
            className={({ isActive }) =>
              `sidebar-link ${isActive ? "active" : ""}`
            }
          >
            <FontAwesomeIcon icon={faDiagramProject} className="sidebar-icon" />
            <span>Projects</span>
          </NavLink>

          <NavLink
            to="/tasks"
            className={({ isActive }) =>
              `sidebar-link ${isActive ? "active" : ""}`
            }
          >
            <FontAwesomeIcon icon={faListCheck} className="sidebar-icon" />
            <span>Tasks</span>
          </NavLink>

          <NavLink
            to="/calendar"
            className={({ isActive }) =>
              `sidebar-link ${isActive ? "active" : ""}`
            }
          >
            <FontAwesomeIcon icon={faCalendar} className="sidebar-icon" />
            <span>Calendar</span>
          </NavLink>

          <NavLink
            to="/team"
            className={({ isActive }) =>
              `sidebar-link ${isActive ? "active" : ""}`
            }
          >
            <FontAwesomeIcon icon={faUserGroup} className="sidebar-icon" />
            <span>Team</span>
          </NavLink>
        </nav>
      </div>

      {/* Personal navigation */}
      <div className="sidebar-section">
        <p className="sidebar-section-title">
          Personal
        </p>

        <nav>
          <a className="sidebar-link" href="#">
            <FontAwesomeIcon icon={faBell} />
            <span>Notifications</span>
            <span className="notification-count">8</span>
          </a>

          <a className="sidebar-link" href="#">
            <FontAwesomeIcon icon={faGear} />
            <span>Settings</span>
          </a>
        </nav>
      </div>

    </aside>
  );
}

export default Sidebar;
