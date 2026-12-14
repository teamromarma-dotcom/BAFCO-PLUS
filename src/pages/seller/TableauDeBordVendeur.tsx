import { getProductsBySeller } from '../../data/products';

export function TableauDeBordVendeur() {
  const myProducts = getProductsBySeller('seller1');

  const stats = [
    { label: 'Produits en ligne', value: myProducts.length, icon: '🛍️' },
    { label: 'Commandes', value: '0', icon: '📦' },
    { label: 'Revenus du mois', value: '0 FCFA', icon: '💰' },
    { label: 'Note moyenne', value: '—', icon: '⭐' },
  ];

  return (
    <div className="container-main py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Tableau de bord vendeur</h1>
        <p className="text-gray-600">Gérez votre boutique BAFCO PLUS</p>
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

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="card">
          <div className="card-header flex items-center justify-between">
            <h2 className="font-semibold text-gray-900">Mes produits récents</h2>
            <a href="/vendeur/produits" className="text-sm text-primary hover:underline">Tout voir</a>
          </div>
          <div className="divide-y divide-gray-100">
            {myProducts.slice(0, 5).map((product) => (
              <div key={product.id} className="flex items-center gap-3 p-4">
                <img src={product.images[0]} alt="" className="w-12 h-12 rounded-lg object-cover" loading="lazy" />
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-gray-900 text-sm truncate">{product.name}</p>
                  <p className="text-sm text-gray-600">{product.price.toLocaleString('fr-FR')} FCFA</p>
                </div>
                <span className={`badge ${product.inStock ? 'badge-success' : 'badge-danger'}`}>
                  {product.inStock ? 'En stock' : 'Épuisé'}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Actions rapides</h2>
          <div className="space-y-3">
            {[
              { label: 'Ajouter un produit', href: '/vendeur/produits', icon: '➕' },
              { label: 'Gérer ma boutique', href: '/vendeur/boutique', icon: '🏪' },
              { label: 'Voir les commandes', href: '/vendeur/commandes', icon: '📦' },
              { label: 'Statistiques', href: '/vendeur/statistiques', icon: '📊' },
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