import { Link } from 'react-router-dom';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    'Découvrir': [
      { label: 'Toutes les boutiques', href: '/boutiques' },
      { label: 'Produits', href: '/produits' },
      { label: 'Services', href: '/services' },
      { label: 'Formations', href: '/formations' },
      { label: 'Catégories', href: '/categories' },
    ],
    'Pour les vendeurs': [
      { label: 'Devenir vendeur', href: '/devenir-vendeur' },
      { label: 'Créer une boutique', href: '/creer-boutique' },
      { label: 'Tableau de bord', href: '/tableau-de-bord' },
      { label: 'Gérer les commandes', href: '/commandes' },
      { label: 'Statistiques', href: '/statistiques' },
    ],
    'Pour les clients': [
      { label: 'Mes commandes', href: '/mes-commandes' },
      { label: 'Mes favoris', href: '/favoris' },
      { label: 'Mes avis', href: '/mes-avis' },
      { label: 'Aide & Support', href: '/aide' },
      { label: 'Contact', href: '/contact' },
    ],
    'Entreprise': [
      { label: 'À propos', href: '/apropos' },
      { label: 'Carrières', href: '/carrieres' },
      { label: 'Presse', href: '/presse' },
      { label: 'Partenariats', href: '/partenariats' },
      { label: 'Blog', href: '/blog' },
    ],
    'Légal': [
      { label: 'Conditions d\'utilisation', href: '/conditions' },
      { label: 'Politique de confidentialité', href: '/confidentialite' },
      { label: 'Politique de cookies', href: '/cookies' },
      { label: 'Signalement d\'abus', href: '/signalement' },
      { label: 'Accessibilité', href: '/accessibilite' },
    ],
  };

  const socialLinks = [
    { name: 'Facebook', href: '#', icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
    )},
    { name: 'Twitter', href: '#', icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/></svg>
    )},
    { name: 'Instagram', href: '#', icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
    )},
    { name: 'LinkedIn', href: '#', icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
    )},
    { name: 'YouTube', href: '#', icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814z"/><path d="M9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
    )},
  ];

  return (
    <footer className="bg-gray-900 text-gray-300" role="contentinfo">
      <div className="container-main py-12 lg:py-16">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2 text-white font-bold text-xl mb-4" aria-label="BAFCO PLUS - Accueil">
              <span className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-white font-bold text-xl">
                B+
              </span>
              <span>BAFCO PLUS</span>
            </Link>
            <p className="text-gray-400 text-sm max-w-xs mb-6">
              La plateforme numérique qui rassemble entrepreneurs, commerçants, formateurs et clients au Bénin et en Afrique.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="text-gray-400 hover:text-white transition-colors"
                  aria-label={social.name}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Links columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="text-white font-semibold mb-4">{category}</h3>
              <ul className="space-y-3" role="list">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      to={link.href}
                      className="text-sm text-gray-400 hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500">
            © {currentYear} BAFCO PLUS. Tous droits réservés.
          </p>
          <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
            <Link to="/conditions" className="hover:text-white transition-colors">Conditions</Link>
            <span aria-hidden="true">·</span>
            <Link to="/confidentialite" className="hover:text-white transition-colors">Confidentialité</Link>
            <span aria-hidden="true">·</span>
            <Link to="/cookies" className="hover:text-white transition-colors">Cookies</Link>
            <span aria-hidden="true">·</span>
            <Link to="/accessibilite" className="hover:text-white transition-colors">Accessibilité</Link>
          </div>
          <p className="text-sm text-gray-500">
            Développé avec ❤️ pour le Bénin et l'Afrique
          </p>
        </div>
      </div>
    </footer>
  );
}