
import { useState } from 'react';
import { Menu, X, Dumbbell } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, NavLink } from 'react-router-dom';

const links = [
  { name: 'Home', to: '/' },
  { name: 'About', to: '/about' },
  { name: 'Features', to: '/features' },
  { name: 'Programs', to: '/programs' },
  { name: 'Trainers', to: '/trainers' },
  { name: 'Membership', to: '/membership' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar">
      <Link to="/" className="logo">
        <Dumbbell size={27} color="#D6A64F" />
        <span>IRON<span className="gold">VAULT</span></span>
      </Link>

      <nav className="desktop-nav">
        {links.map((link) => (
          <NavLink
            key={link.name}
            to={link.to}
            end={link.to === '/'}
          >
            {link.name}
          </NavLink>
        ))}
      </nav>

      <Link to="/membership" className="nav-cta">
        JOIN NOW <span>↗</span>
      </Link>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
      >
        {menuOpen ? <X /> : <Menu />}
      </button>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            className="mobile-nav"
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
          >
            {links.map((link) => (
              <NavLink
                key={link.name}
                to={link.to}
                end={link.to === '/'}
                onClick={() => setMenuOpen(false)}
              >
                {link.name}
              </NavLink>
            ))}
            <NavLink
              to="/membership"
              onClick={() => setMenuOpen(false)}
            >
              JOIN NOW ↗
            </NavLink>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
