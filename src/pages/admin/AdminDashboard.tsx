import { products } from '../../data/products';

export function AdminDashboard() {
  const stats = [
    { label: 'Utilisateurs', value: '1', icon: '👥' },
    { label: 'Boutiques', value: '7', icon: '🏪' },
    { label: 'Produits', value: products.length, icon: '🛍️' },
    { label: 'Commandes', value: '0', icon: '📦' },
  ];

  return (
    <div className="container-main py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Administration BAFCO PLUS</h1>
        <p className="text-gray-600">Vue d'ensemble de la plateforme</p>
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
          <div className="card-header">
            <h2 className="font-semibold text-gray-900">Navigation admin</h2>
          </div>
          <div className="card-body grid sm:grid-cols-2 gap-3">
            {[
              { label: 'Utilisateurs', href: '/admin/utilisateurs', icon: '👥' },
              { label: 'Boutiques', href: '/admin/boutiques', icon: '🏪' },
              { label: 'Commandes', href: '/admin/commandes', icon: '📦' },
              { label: 'Litiges', href: '/admin/litiges', icon: '⚖️' },
              { label: 'Paiements', href: '/admin/paiements', icon: '💳' },
              { label: 'Statistiques', href: '/admin/statistiques', icon: '📊' },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="flex items-center gap-3 p-3 rounded-lg border border-gray-200 hover:border-primary hover:bg-primary-light transition-colors"
              >
                <span className="text-xl">{item.icon}</span>
                <span className="font-medium text-gray-900 text-sm">{item.label}</span>
              </a>
            ))}
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <h2 className="font-semibold text-gray-900">Derniers produits ajoutés</h2>
          </div>
          <div className="divide-y divide-gray-100">
            {products.slice(0, 5).map((product) => (
              <div key={product.id} className="flex items-center gap-3 p-4">
                <img src={product.images[0]} alt="" className="w-10 h-10 rounded-lg object-cover" loading="lazy" />
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-gray-900 text-sm truncate">{product.name}</p>
                  <p className="text-sm text-gray-600">{product.sellerName}</p>
                </div>
                <span className="badge badge-gray">{product.category}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}