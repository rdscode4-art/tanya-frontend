import { NavLink } from "react-router-dom";

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <span>TDEMS</span> Admin Panel
      </div>
      
      <ul className="sidebar-menu">
        <li>
          <NavLink to="/" end className="sidebar-link">
            <span>📊</span> Dashboard
          </NavLink>
        </li>
        <li>
          <NavLink to="/services" className="sidebar-link">
            <span>🛠️</span> Manage Services
          </NavLink>
        </li>
        <li>
          <NavLink to="/projects" className="sidebar-link">
            <span>💼</span> Manage Projects
          </NavLink>
        </li>
        <li>
          <NavLink to="/blogs" className="sidebar-link">
            <span>✍️</span> Manage Blog
          </NavLink>
        </li>
        <li>
          <NavLink to="/careers" className="sidebar-link">
            <span>🚀</span> Manage Careers
          </NavLink>
        </li>
        <li>
          <NavLink to="/clients" className="sidebar-link">
            <span>👥</span> Manage Clients
          </NavLink>
        </li>
        <li>
          <NavLink to="/testimonials" className="sidebar-link">
            <span>💬</span> Manage Testimonials
          </NavLink>
        </li>
        <li>
          <NavLink to="/inquiries" className="sidebar-link">
            <span>📥</span> Contact Inbox
          </NavLink>
        </li>
        <li>
          <NavLink to="/settings" className="sidebar-link">
            <span>⚙️</span> Site Settings
          </NavLink>
        </li>
      </ul>
    </aside>
  );
}
