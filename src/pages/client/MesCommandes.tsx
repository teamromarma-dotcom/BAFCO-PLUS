import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Package, Eye, Star, ChevronDown, ChevronUp } from 'lucide-react';

const mockOrders = [
  {
    id: 'CMD-2024-001',
    date: '2024-01-15',
    status: 'delivered',
    items: [
      { id: '1', name: 'iPhone 15 Pro Max 256Go', price: 899000, qty: 1, image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400', seller: 'TechStore Bénin' },
      { id: '3', name: 'Robe Africaine Wax Premium', price: 25000, qty: 2, image: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400', seller: 'AfroChic Mode' },
    ],
    total: 949000,
    shipping: 5000,
    address: 'Cotonou, Haie Vive, Lot 45',
    tracking: 'TRK-2024-001234',
  },
  {
    id: 'CMD-2024-002',
    date: '2024-01-10',
    status: 'shipped',
    items: [
      { id: '5', name: 'Sac à Main Cuir Artisanal', price: 45000, qty: 1, image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400', seller: 'Marocain Design' },
    ],
    total: 50000,
    shipping: 5000,
    address: 'Cotonou, Akpakpa, Rue 12',
    tracking: 'TRK-2024-001198',
  },
  {
    id: 'CMD-2024-003',
    date: '2024-01-05',
    status: 'processing',
    items: [
      { id: '2', name: 'MacBook Air M2 13"', price: 720000, qty: 1, image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400', seller: 'TechStore Bénin' },
    ],
    total: 725000,
    shipping: 5000,
    address: 'Cotonou, Haie Vive, Lot 45',
    tracking: null,
  },
];

const statusLabels: Record<string, { label: string; class: string }> = {
  pending: { label: 'En attente', class: 'badge-warning' },
  processing: { label: 'En préparation', class: 'badge-info' },
  shipped: { label: 'Expédié', class: 'badge-primary' },
  delivered: { label: 'Livré', class: 'badge-success' },
  cancelled: { label: 'Annulé', class: 'badge-error' },
};

export function MesCommandes() {
  const [expandedOrder, setExpandedOrder] = useState<string | null>(null);

  return (
    <div className="container-main py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Mes commandes</h1>

      {mockOrders.length === 0 ? (
        <div className="card p-12 text-center">
          <Package className="w-16 h-16 mx-auto text-gray-300 mb-4" />
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Aucune commande</h2>
          <p className="text-gray-500 mb-6">Vous n'avez pas encore passé de commande.</p>
          <a href="/recherche" className="btn btn-primary">Découvrir des produits</a>
        </div>
      ) : (
        <div className="space-y-4">
          {mockOrders.map(order => (
            <div key={order.id} className="card overflow-hidden">
              <div
                className="p-4 sm:p-6 cursor-pointer"
                onClick={() => setExpandedOrder(expandedOrder === order.id ? null : order.id)}
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className={`w-3 h-3 rounded-full ${statusLabels[order.status].class.replace('badge-', 'bg-')}`} />
                    <div>
                      <p className="font-bold text-gray-900">{order.id}</p>
                      <p className="text-sm text-gray-500">
                        {new Date(order.date).toLocaleDateString('fr-FR')} • {order.items.length} article(s)
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className={statusLabels[order.status].class}>{statusLabels[order.status].label}</span>
                    <span className="font-bold text-primary text-lg">
                      {order.total.toLocaleString('fr-FR')} FCFA
                    </span>
                    <button className="p-2 hover:bg-gray-100 rounded-xl transition-colors">
                      {expandedOrder === order.id ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                    </button>
                  </div>
                </div>
              </div>

              {expandedOrder === order.id && (
                <div className="border-t bg-gray-50 p-4 sm:p-6 space-y-4">
                  <div className="space-y-3">
                    {order.items.map(item => (
                      <Link
                        key={item.id}
                        to={`/offre/${item.id}`}
                        className="flex items-center gap-3 p-3 bg-white rounded-xl border"
                      >
                        <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded-lg" />
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-gray-900 truncate">{item.name}</p>
                          <p className="text-sm text-gray-500">{item.seller}</p>
                          <p className="text-sm text-gray-500">Qté: {item.qty}</p>
                        </div>
                        <span className="font-bold text-primary">{item.price.toLocaleString('fr-FR')} FCFA</span>
                      </Link>
                    ))}
                  </div>

                  <div className="grid sm:grid-cols-3 gap-4 pt-4 border-t">
                    <div>
                      <p className="text-sm text-gray-500">Sous-total</p>
                      <p className="font-semibold text-gray-900">
                        {(order.total - order.shipping).toLocaleString('fr-FR')} FCFA
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Livraison</p>
                      <p className="font-semibold text-gray-900">{order.shipping.toLocaleString('fr-FR')} FCFA</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Total</p>
                      <p className="font-bold text-primary text-lg">{order.total.toLocaleString('fr-FR')} FCFA</p>
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm font-medium text-gray-900">Adresse de livraison</p>
                      <p className="text-sm text-gray-600 mt-1">{order.address}</p>
                    </div>
                    {order.tracking && (
                      <div>
                        <p className="text-sm font-medium text-gray-900">Numéro de suivi</p>
                        <p className="text-sm text-primary font-mono mt-1">{order.tracking}</p>
                      </div>
                    )}
                  </div>

                  <div className="flex gap-3 pt-2">
                    <Link to={`/commande/${order.id}`} className="btn btn-outline flex-1">
                      <Eye className="w-4 h-4 mr-2" /> Détails complets
                    </Link>
                    {order.status === 'delivered' && (
                      <button className="btn btn-primary flex-1">
                        <Star className="w-4 h-4 mr-2" /> Laisser un avis
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
