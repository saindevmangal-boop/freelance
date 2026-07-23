import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const navItems = [
  { to: '/', label: 'Dashboard', end: true },
  { to: '/clients', label: 'Clients' },
  { to: '/projects', label: 'Projects' },
  { to: '/time', label: 'Time Tracker' },
  { to: '/invoices', label: 'Invoices' },
];

const Sidebar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  if (!user) return null;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <aside className="w-60 shrink-0 bg-ink-900 text-paper flex flex-col h-screen sticky top-0">
      <div className="px-6 pt-7 pb-6">
        <p className="font-display italic text-2xl leading-none text-white">FreelanceFlow</p>
        <p className="text-[11px] font-mono uppercase tracking-widest text-ink-400 mt-1.5">
          Ledger &amp; Workbench
        </p>
      </div>

      <nav className="flex-1 px-3 space-y-0.5">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) =>
              `flex items-center gap-2 pl-3.5 pr-3 py-2 rounded-md text-sm transition relative ${
                isActive
                  ? 'bg-ink-800 text-white font-medium'
                  : 'text-ink-400 hover:text-paper hover:bg-ink-800/60'
              }`
            }
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <span className="absolute left-0 top-1.5 bottom-1.5 w-[3px] rounded-full bg-forest-500" />
                )}
                {item.label}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="px-3 pb-5 pt-4 border-t border-ink-800">
        <div className="px-3 mb-3">
          <p className="text-sm font-medium text-white truncate">{user.name}</p>
          <p className="text-xs text-ink-400 truncate">{user.businessName || user.email}</p>
        </div>
        <button
          onClick={handleLogout}
          className="w-full text-left px-3 py-1.5 rounded-md text-sm text-ink-400 hover:text-clay-500 hover:bg-ink-800/60 transition"
        >
          Log out
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
