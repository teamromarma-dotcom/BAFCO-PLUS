import { useAuth } from '../../context/AuthContext';
import { getFeaturedProducts } from '../../data/products';

export function TableauDeBordClient() {
  const { user } = useAuth();
  const featured = getFeaturedProducts().slice(0, 4);

  const stats = [
    { label: 'Commandes', value: '0', icon: '📦' },
    { label: 'Favoris', value: '0', icon: '❤️' },
    { label: 'Avis laissés', value: '0', icon: '⭐' },
    { label: 'Panier', value: '0', icon: '🛒' },
  ];

  return (
    <div className="container-main py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Bonjour {user?.email.split('@')[0]} 👋
        </h1>
        <p className="text-gray-600">Bienvenue sur votre espace personnel BAFCO PLUS</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat) => (
          <div key={stat.label} className="card p-4 sm:p-6">
            <div className="text-2xl mb-2">{stat.icon}</div>
            <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
            <div className="text-sm text-gray-600">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Recommandé pour vous</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {featured.map((product) => (
              <div key={product.id} className="card overflow-hidden">
                <img
                  src={product.images[0]}
                  alt={product.name}
                  className="w-full h-40 object-cover"
                  loading="lazy"
                />
                <div className="p-4">
                  <h3 className="font-medium text-gray-900 text-sm line-clamp-1">{product.name}</h3>
                  <p className="text-primary font-bold mt-1">{product.price.toLocaleString('fr-FR')} FCFA</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Accès rapide</h2>
          <div className="space-y-3">
            {[
              { label: 'Mes commandes', href: '/mes-commandes', icon: '📦' },
              { label: 'Mes favoris', href: '/favoris', icon: '❤️' },
              { label: 'Mon profil', href: '/mon-profil', icon: '👤' },
              { label: 'Paramètres', href: '/parametres', icon: '⚙️' },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="card flex items-center gap-3 p-4 hover:shadow-md"
              >
                <span className="text-xl">{item.icon}</span>
                <span className="font-medium text-gray-900">{item.label}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}