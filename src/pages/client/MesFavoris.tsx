import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Trash2, Eye } from 'lucide-react';

const mockFavorites = [
  { id: '1', name: 'iPhone 15 Pro Max 256Go', price: 899000, originalPrice: 1100000, image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400', seller: 'TechStore Bénin', sellerId: 'seller-1', inStock: true, isNew: true },
  { id: '2', name: 'MacBook Air M2 13"', price: 720000, image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400', seller: 'TechStore Bénin', sellerId: 'seller-1', inStock: true, isFeatured: true },
  { id: '3', name: 'Robe Africaine Wax Premium', price: 25000, image: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400', seller: 'AfroChic Mode', sellerId: 'seller-2', inStock: true },
  { id: '4', name: 'Casque Sony WH-1000XM5', price: 185000, originalPrice: 220000, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400', seller: 'AudioPro', sellerId: 'seller-3', inStock: false },
  { id: '5', name: 'Sac à Main Cuir Artisanal', price: 45000, image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400', seller: 'Marocain Design', sellerId: 'seller-4', inStock: true },
];

export function MesFavoris() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedItems, setSelectedItems] = useState<string[]>([]);

  const toggleSelect = (id: string) => {
    setSelectedItems(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  const removeSelected = () => {
    // In a real app, this would call an API
    alert(`${selectedItems.length} produit(s) retiré(s) des favoris`);
    setSelectedItems([]);
  };

  const formatPrice = (price: number) => price.toLocaleString('fr-FR') + ' FCFA';

  return (
    <div className="container-main py-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Mes favoris <span className="text-primary font-normal">({mockFavorites.length})</span></h1>
        <div className="flex items-center gap-3">
          {selectedItems.length > 0 && (
            <button onClick={removeSelected} className="btn btn-outline text-red-600 border-red-200 hover:bg-red-50">
              <Trash2 className="w-4 h-4 mr-2" /> Retirer ({selectedItems.length})
            </button>
          )}
          <div className="flex border rounded-xl overflow-hidden">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-3 ${viewMode === 'grid' ? 'bg-primary text-white' : 'hover:bg-gray-100'}`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg>
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-3 ${viewMode === 'list' ? 'bg-primary text-white' : 'hover:bg-gray-100'}`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
            </button>
          </div>
        </div>
      </div>

      {mockFavorites.length === 0 ? (
        <div className="card p-12 text-center">
          <Heart className="w-16 h-16 mx-auto text-gray-300 mb-4" />
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Aucun favori pour le moment</h2>
          <p className="text-gray-500 mb-6">Ajoutez des produits à vos favoris en cliquant sur le cœur depuis les pages produits.</p>
          <Link to="/recherche" className="btn btn-primary">Découvrir des produits</Link>
        </div>
      ) : (
        <>
          {viewMode === 'grid' && (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {mockFavorites.map(product => (
                <div key={product.id} className="card overflow-hidden group relative">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      loading="lazy"
                    />
                    {product.isNew && <span className="absolute top-2 left-2 badge badge-success">Nouveau</span>}
                    {product.isFeatured && <span className="absolute top-2 left-2 badge badge-warning">Vedette</span>}
                    {!product.inStock && <div className="absolute inset-0 bg-black/50 flex items-center justify-center"><span className="badge badge-error text-lg">Rupture</span></div>}

                    <button
                      onClick={(e) => { e.stopPropagation(); toggleSelect(product.id); }}
                      className={`absolute top-2 right-2 p-2 rounded-full transition-colors ${selectedItems.includes(product.id) ? 'bg-primary text-white' : 'bg-white/90 text-gray-600 hover:bg-red-500 hover:text-white'}`}
                    >
                      <Heart className={`w-5 h-5 ${selectedItems.includes(product.id) ? 'fill-current' : ''}`} />
                    </button>
                  </div>
                  <div className="p-4">
                    <Link to={`/offre/${product.id}`} className="block">
                      <h3 className="font-semibold text-gray-900 line-clamp-1 mb-1 group-hover:text-primary transition-colors">{product.name}</h3>
                      <p className="text-xs text-gray-500 mb-2">{product.seller}</p>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-primary text-lg">{formatPrice(product.price)}</span>
                        {product.originalPrice && (
                          <span className="text-sm line-through text-gray-400">{formatPrice(product.originalPrice)}</span>
                        )}
                      </div>
                    </Link>
                    <div className="flex gap-2 mt-3">
                      <Link to={`/offre/${product.id}`} className="btn btn-primary flex-1 text-center py-2">
                        <Eye className="w-4 h-4 mr-1" /> Voir
                      </Link>
                      <button
                        onClick={(e) => { e.stopPropagation(); toggleSelect(product.id); }}
                        className="btn btn-outline p-2"
                        aria-label={selectedItems.includes(product.id) ? 'Retirer des favoris' : 'Ajouter aux favoris'}
                      >
                        <Heart className={`w-5 h-5 ${selectedItems.includes(product.id) ? 'fill-current text-red-500' : 'text-gray-400'}`} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {viewMode === 'list' && (
            <div className="space-y-3">
              {mockFavorites.map(product => (
                <div key={product.id} className="card p-4 flex items-center gap-4 hover:shadow-md transition-shadow">
                  <input
                    type="checkbox"
                    checked={selectedItems.includes(product.id)}
                    onChange={() => toggleSelect(product.id)}
                    className="w-5 h-5 text-primary rounded border-gray-300 focus:ring-primary"
                  />
                  <Link to={`/offre/${product.id}`} className="flex-1 flex items-center gap-4 min-w-0">
                    <img src={product.image} alt={product.name} className="w-16 h-16 object-cover rounded-lg" />
                    <div className="min-w-0">
                      <h3 className="font-semibold text-gray-900 truncate">{product.name}</h3>
                      <p className="text-sm text-gray-500">{product.seller}</p>
                    </div>
                  </Link>
                  <div className="text-right">
                    <p className="font-bold text-primary text-lg">{formatPrice(product.price)}</p>
                    {product.originalPrice && <p className="text-sm line-through text-gray-400">{formatPrice(product.originalPrice)}</p>}
                    {!product.inStock && <span className="badge badge-error mt-1">Rupture</span>}
                  </div>
                  <button
                    onClick={(e) => { e.stopPropagation(); toggleSelect(product.id); }}
                    className="p-2 hover:bg-gray-100 rounded-xl text-gray-400 hover:text-red-500"
                  >
                    <Heart className={`w-5 h-5 ${selectedItems.includes(product.id) ? 'fill-current text-red-500' : ''}`} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
