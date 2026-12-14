import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Heart, Package, Star, CreditCard, Bell, Settings, LogOut, User } from 'lucide-react';

const tabs = [
  { id: 'dashboard', label: 'Tableau de bord', icon: <User className="w-5 h-5" /> },
  { id: 'orders', label: 'Mes commandes', icon: <Package className="w-5 h-5" /> },
  { id: 'favorites', label: 'Mes favoris', icon: <Heart className="w-5 h-5" /> },
  { id: 'reviews', label: 'Mes avis', icon: <Star className="w-5 h-5" /> },
  { id: 'payments', label: 'Paiements', icon: <CreditCard className="w-5 h-5" /> },
  { id: 'notifications', label: 'Notifications', icon: <Bell className="w-5 h-5" /> },
  { id: 'settings', label: 'Paramètres', icon: <Settings className="w-5 h-5" /> },
];

const mockOrders = [
  { id: 'CMD-2024-001', date: '2024-01-15', status: 'delivered', items: 3, total: 924000 },
  { id: 'CMD-2024-002', date: '2024-01-10', status: 'shipped', items: 1, total: 285000 },
  { id: 'CMD-2024-003', date: '2024-01-05', status: 'processing', items: 2, total: 43500 },
];

const mockFavorites = [
  { id: '1', name: 'iPhone 15 Pro Max 256Go', price: 899000, image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400', seller: 'TechStore Bénin' },
  { id: '3', name: 'Robe Africaine Wax Premium', price: 25000, image: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400', seller: 'AfroChic Mode' },
];

const statusLabels: Record<string, { label: string; class: string }> = {
  pending: { label: 'En attente', class: 'badge-warning' },
  processing: { label: 'En préparation', class: 'badge-info' },
  shipped: { label: 'Expédié', class: 'badge-primary' },
  delivered: { label: 'Livré', class: 'badge-success' },
  cancelled: { label: 'Annulé', class: 'badge-error' },
};

export function CompteClient() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('dashboard');

  if (!user) return navigate('/connexion');

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="container-main py-8">
      <div className="grid lg:grid-cols-4 gap-8">
        {/* Sidebar */}
        <aside className="lg:col-span-1">
          <div className="card p-6 sticky top-24">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-full bg-primary-light flex items-center justify-center text-2xl font-bold text-primary">
                {user.name?.charAt(0).toUpperCase() || 'U'}
              </div>
              <div>
                <p className="font-bold text-gray-900">{user.name || 'Utilisateur'}</p>
                <p className="text-sm text-gray-500 capitalize">{user.role}</p>
              </div>
            </div>

            <nav className="space-y-1">
              {tabs.map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left text-sm font-medium transition-all ${
                    activeTab === tab.id
                      ? 'bg-primary-light text-primary'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  {tab.icon}
                  <span>{tab.label}</span>
                </button>
              ))}
            </nav>

            <button
              onClick={handleLogout}
              className="w-full flex items-center justify-center gap-2 mt-6 px-4 py-3 text-red-600 font-medium rounded-xl hover:bg-red-50 transition-colors"
            >
              <LogOut className="w-5 h-5" /> Déconnexion
            </button>
          </div>
        </aside>

        {/* Content */}
        <div className="lg:col-span-3 space-y-6">
          {/* Dashboard */}
          {activeTab === 'dashboard' && (
            <div>
              <h1 className="text-2xl font-bold text-gray-900 mb-6">Bonjour, {user.name?.split(' ')[0] || 'Utilisateur'} !</h1>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                {[
                  { label: 'Commandes', value: '3', icon: <Package className="w-5 h-5" />, color: 'bg-blue-500' },
                  { label: 'Favoris', value: mockFavorites.length.toString(), icon: <Heart className="w-5 h-5" />, color: 'bg-pink-500' },
                  { label: 'Avis donnés', value: '2', icon: <Star className="w-5 h-5" />, color: 'bg-amber-500' },
                  { label: 'Paiements', value: '3', icon: <CreditCard className="w-5 h-5" />, color: 'bg-green-500' },
                ].map(stat => (
                  <div key={stat.label} className="card p-5 flex items-center gap-4">
                    <div className={`p-3 rounded-xl ${stat.color}`}>{stat.icon}</div>
                    <div>
                      <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                      <p className="text-xs text-gray-500">{stat.label}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid lg:grid-cols-2 gap-6">
                <div className="card p-6">
                  <h2 className="font-bold text-gray-900 mb-4">Commandes récentes</h2>
                  <div className="space-y-3">
                    {mockOrders.slice(0, 3).map(order => (
                      <Link
                        key={order.id}
                        to={`/mes-commandes`}
                        className="flex items-center justify-between p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
                      >
                        <div>
                          <p className="font-medium text-gray-900">{order.id}</p>
                          <p className="text-xs text-gray-500">{order.items} article(s) • {order.total.toLocaleString('fr-FR')} FCFA</p>
                        </div>
                        <span className={statusLabels[order.status].class}>{statusLabels[order.status].label}</span>
                      </Link>
                    ))}
                    <Link to="/mes-commandes" className="text-primary text-sm font-medium hover:underline">Voir toutes les commandes</Link>
                  </div>
                </div>

                <div className="card p-6">
                  <h2 className="font-bold text-gray-900 mb-4">Produits favoris</h2>
                  <div className="space-y-3">
                    {mockFavorites.slice(0, 3).map(fav => (
                      <Link
                        key={fav.id}
                        to={`/offre/${fav.id}`}
                        className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
                      >
                        <img src={fav.image} alt={fav.name} className="w-12 h-12 object-cover rounded-lg" />
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-gray-900 truncate">{fav.name}</p>
                          <p className="text-sm text-primary font-bold">{fav.price.toLocaleString('fr-FR')} FCFA</p>
                        </div>
                      </Link>
                    ))}
                    <Link to="/favoris" className="text-primary text-sm font-medium hover:underline">Voir tous les favoris</Link>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Orders */}
          {activeTab === 'orders' && (
            <div>
              <h1 className="text-2xl font-bold text-gray-900 mb-6">Mes commandes</h1>
              <div className="space-y-4">
                {mockOrders.map(order => (
                  <div key={order.id} className="card p-5">
                    <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                      <div>
                        <p className="font-bold text-gray-900">{order.id}</p>
                        <p className="text-sm text-gray-500">{new Date(order.date).toLocaleDateString('fr-FR')} • {order.items} article(s)</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className={statusLabels[order.status].class}>{statusLabels[order.status].label}</span>
                        <span className="font-bold text-primary">{order.total.toLocaleString('fr-FR')} FCFA</span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Link to={`/commande/${order.id}`} className="btn btn-outline btn-sm">Détails</Link>
                      <button className="btn btn-primary btn-sm" disabled={order.status !== 'delivered'}>Laisser un avis</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Favorites */}
          {activeTab === 'favorites' && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h1 className="text-2xl font-bold text-gray-900">Mes favoris ({mockFavorites.length})</h1>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {mockFavorites.map(fav => (
                  <div key={fav.id} className="card overflow-hidden group">
                    <div className="relative aspect-square overflow-hidden">
                      <img src={fav.image} alt={fav.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold text-gray-900 line-clamp-1">{fav.name}</h3>
                      <p className="text-sm text-gray-500 mt-1">{fav.seller}</p>
                      <div className="flex items-center justify-between mt-3">
                        <span className="font-bold text-primary">{fav.price.toLocaleString('fr-FR')} FCFA</span>
                        <button className="btn btn-sm btn-outline text-red-600 border-red-200 hover:bg-red-50">
                          <Heart className="w-4 h-4 fill-red-500 text-red-500" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Reviews */}
          {activeTab === 'reviews' && (
            <div>
              <h1 className="text-2xl font-bold text-gray-900 mb-6">Mes avis</h1>
              <div className="card p-6 text-center text-gray-500">
                <Star className="w-12 h-12 mx-auto text-gray-300 mb-3" />
                <p>Aucun avis pour le moment. Laissez un avis après vos achats !</p>
              </div>
            </div>
          )}

          {/* Payments */}
          {activeTab === 'payments' && (
            <div>
              <h1 className="text-2xl font-bold text-gray-900 mb-6">Méthodes de paiement</h1>
              <div className="space-y-4">
                {[
                  { type: 'Mobile Money', detail: 'MTN Mobile Money • +229 97 ** ** **', icon: '📱' },
                  { type: 'Carte Bancaire', detail: 'Visa •••• 4242', icon: '💳' },
                  { type: 'Espèces', detail: 'Paiement à la livraison', icon: '💵' },
                ].map((pm, i) => (
                  <div key={i} className="card p-5 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary-light flex items-center justify-center text-xl">{pm.icon}</div>
                    <div className="flex-1">
                      <p className="font-semibold text-gray-900">{pm.type}</p>
                      <p className="text-sm text-gray-500">{pm.detail}</p>
                    </div>
                    <button className="btn btn-outline btn-sm">Modifier</button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Notifications */}
          {activeTab === 'notifications' && (
            <div>
              <h1 className="text-2xl font-bold text-gray-900 mb-6">Notifications</h1>
              <div className="space-y-3">
                {[
                  { text: 'Votre commande CMD-2024-002 a été expédiée', time: 'Il y a 2h', unread: true },
                  { text: 'Nouveau message de TechStore Bénin', time: 'Hier', unread: true },
                  { text: 'Promotion : -20% sur les smartphones', time: 'Il y a 3 jours', unread: false },
                ].map((notif, i) => (
                  <div key={i} className={`card p-4 ${notif.unread ? 'bg-primary-light/30 border-primary' : ''}`}>
                    <div className="flex items-start gap-3">
                      <div className={`w-2 h-2 mt-2 rounded-full ${notif.unread ? 'bg-primary' : 'bg-gray-300'}`} />
                      <div className="flex-1">
                        <p className={`${notif.unread ? 'font-semibold' : ''} text-gray-900`}>{notif.text}</p>
                        <p className="text-xs text-gray-500 mt-1">{notif.time}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Settings */}
          {activeTab === 'settings' && (
            <div>
              <h1 className="text-2xl font-bold text-gray-900 mb-6">Paramètres</h1>
              <div className="card p-6 space-y-6 max-w-xl">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Nom complet</label>
                  <input type="text" defaultValue={user.name || ''} className="input" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                  <input type="email" defaultValue={user.email || ''} className="input" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Téléphone</label>
                  <input type="tel" placeholder="+229 97 00 00 00" className="input" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Adresse par défaut</label>
                  <textarea rows={3} placeholder="Votre adresse complète pour la livraison" className="input" />
                </div>
                <button className="btn btn-primary">Enregistrer les modifications</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
