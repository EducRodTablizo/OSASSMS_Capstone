import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  ClipboardList,
  FileText,
  FilePlus,
  Users,
  DollarSign,
  MapPin,
  Globe2,
  Award,
  FileSignature,
  BarChart3,
  Settings,
  Info,
  LogOut,
} from 'lucide-react';

const items = [
  { label: 'Dashboard', to: '/dashboard', icon: LayoutDashboard },
  { label: 'Transaction Logs', to: '/transactions', icon: ClipboardList },
];

const requests = [
  { label: 'Good Moral', to: '/requests/good-moral', icon: FileText },
  { label: 'ID Replacement', to: '/requests/id-replacement', icon: FilePlus },
  { label: 'Student Development Permission', to: '/requests/student-development-permission', icon: Users },
  { label: 'Fundraising', to: '/requests/fundraising', icon: DollarSign },
  { label: 'On-Campus Activity', to: '/requests/on-campus-activity', icon: MapPin },
  { label: 'Off-Campus Activity', to: '/requests/off-campus-activity', icon: Globe2 },
  { label: 'Student Medal Request', to: '/requests/student-medal-request', icon: Award },
  { label: 'New ID Application', to: '/requests/new-id-application', icon: FileSignature },
];

export default function Sidebar({ collapsed }) {
  return (
    <aside className={`sidebar ${collapsed ? 'sidebar-collapsed' : ''}`}>
      <div className="brand-block">
        <div className="brand-mark">PUP</div>
        <div>
          <div className="brand-name">PUP Caloocan</div>
          <div className="brand-subtitle">OSASMS</div>
        </div>
      </div>

      <nav className="menu-group">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
            >
              <Icon className="nav-icon" />
              {item.label}
            </NavLink>
          );
        })}
      </nav>

      <div className="subheader">Student Service Requests</div>
      <nav className="menu-group">
        {requests.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => `nav-link sub-link${isActive ? ' active' : ''}`}
            >
              <Icon className="nav-icon" />
              {item.label}
            </NavLink>
          );
        })}
      </nav>

      <div className="menu-group bottom-links">
        <NavLink to="/settings" className="nav-link">
          <Settings className="nav-icon" />
          User Settings
        </NavLink>
        <NavLink to="/about" className="nav-link">
          <Info className="nav-icon" />
          About System
        </NavLink>
        <NavLink
          to="/login"
          className="nav-link logout-link"
          onClick={() => localStorage.removeItem('osasms_user')}
        >
          <LogOut className="nav-icon" />
          Logout
        </NavLink>
      </div>
    </aside>
  );
}
