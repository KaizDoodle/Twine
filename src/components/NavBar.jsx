import { NavLink } from 'react-router-dom';
import './NavBar.css';

const TABS = [
  { path: '/',        icon: '🏠', label: 'Home'    },
  { path: '/history', icon: '📋', label: 'History' },
  { path: '/budget',  icon: '⚙️',  label: 'Budget'  },
];

export default function NavBar() {
  return (
    <nav className="navbar">
      {TABS.map(tab => (
        <NavLink
          key={tab.path}
          to={tab.path}
          end
          className={({ isActive }) => `nav-tab${isActive ? ' active' : ''}`}
        >
          <span className="nav-tab-icon">{tab.icon}</span>
          <span className="nav-tab-label">{tab.label}</span>
        </NavLink>
      ))}
    </nav>
  );
}
