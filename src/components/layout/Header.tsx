import { Link, NavLink } from 'react-router-dom';
import { Button, Logo } from '../ui';

export function Header() {

  const navItems = [
    { path: '/', label: 'Accueil' },
    { path: '/decouvrir', label: 'Découvrir' },
    { path: '/recherche', label: 'Recherche' },
    { path: '/categories', label: 'Catégories' },
    { path: '/boutiques', label: 'Boutiques' },
    { path: '/apropos', label: 'À propos' },
    { path: '/aide', label: 'Aide' },
  ];

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="container-main">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" aria-label="BAFCO PLUS - Accueil">
            <Logo size="sm" />
          </Link>

          {/* Navigation desktop */}
          <nav className="hidden md:flex items-center gap-6" aria-label="Navigation principale">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `text-sm font-medium transition-colors ${
                    isActive ? 'text-primary' : 'text-gray-600 hover:text-primary'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Actions desktop */}
          <div className="hidden md:flex items-center gap-3">
            <Link to="/connexion">
              <Button variant="ghost" size="sm">Connexion</Button>
            </Link>
            <Link to="/inscription">
              <Button variant="primary" size="sm">Inscription</Button>
            </Link>
            <Link to="/devenir-vendeur">
              <Button variant="secondary" size="sm">Devenir vendeur</Button>
            </Link>
          </div>

          {/* Menu mobile button */}
          <button
            className="md:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100"
            aria-label="Ouvrir le menu"
            aria-expanded="false"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {/* Mobile navigation */}
        <div className="md:hidden py-4 border-t border-gray-100">
          <nav className="flex flex-col gap-2" aria-label="Navigation mobile">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive ? 'bg-primary-light text-primary' : 'text-gray-600 hover:bg-gray-100'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <div className="flex flex-col gap-2 pt-4 border-t border-gray-100">
              <Link to="/connexion" className="text-center">
                <Button variant="outline" className="w-full">Connexion</Button>
              </Link>
              <Link to="/inscription" className="text-center">
                <Button variant="primary" className="w-full">Inscription</Button>
              </Link>
              <Link to="/devenir-vendeur" className="text-center">
                <Button variant="secondary" className="w-full">Devenir vendeur</Button>
              </Link>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}