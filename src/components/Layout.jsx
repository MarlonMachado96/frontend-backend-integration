import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Logo from './Logo';

const navItems = [
  { to: '/satellites', label: 'Satélites' },
  { to: '/users', label: 'Usuários', adminOnly: true },
];

export default function Layout({ children }) {
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const filteredNav = navItems.filter((item) => !item.adminOnly || isAdmin);

  const linkClass = ({ isActive }) => `spx-nav-link${isActive ? ' active' : ''}`;

  return (
    <div className="min-h-screen flex flex-col relative">
      <div className="spx-stars" />

      <header className="relative z-40 border-b border-white/10 bg-black/90 backdrop-blur-md sticky top-0">
        <div className="flex items-center justify-between px-4 md:px-8 h-16">
          <div className="flex items-center gap-3">
            <Logo size={28} />
            <div>
              <p className="spx-display text-sm font-bold text-white leading-none">Orbital</p>
              <p className="spx-display text-[10px] text-zinc-500 leading-none mt-0.5">Control</p>
            </div>
          </div>

          <nav className="hidden md:flex items-center">
            {filteredNav.map((item) => (
              <NavLink key={item.to} to={item.to} className={linkClass}>
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-6">
            <div className="text-right">
              <p className="text-xs text-white font-medium">{user?.name}</p>
              <p className="spx-mono text-[10px] text-zinc-500">{user?.role?.toUpperCase()}</p>
            </div>
            <button type="button" onClick={handleLogout} className="spx-btn-ghost py-2 px-4 text-[10px]">
              Sair
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden spx-btn-ghost py-2 px-3 text-[10px]"
            aria-label="Menu"
          >
            {menuOpen ? 'Fechar' : 'Menu'}
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden border-t border-white/10 bg-black px-4 py-4">
            <nav className="flex flex-col">
              {filteredNav.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={linkClass}
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
            <div className="spx-divider my-4" />
            <p className="text-xs text-zinc-400 mb-3">{user?.name} · {user?.role}</p>
            <button type="button" onClick={handleLogout} className="spx-btn-ghost w-full text-[10px]">
              Sair
            </button>
          </div>
        )}
      </header>

      <main className="relative z-10 flex-1 px-4 md:px-8 py-8 md:py-12 max-w-7xl mx-auto w-full">
        {children}
      </main>

      <footer className="relative z-10 border-t border-white/5 px-8 py-4">
        <p className="spx-display text-[10px] text-zinc-600 text-center">
          Orbital Control System · Earth Orbit Tracking
        </p>
      </footer>
    </div>
  );
}
