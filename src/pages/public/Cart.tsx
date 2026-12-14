import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, Trash2, ArrowRight, ShieldCheck, ArrowLeft } from 'lucide-react';

interface CartItem {
  productId: string;
  name: string;
  price: number;
  image: string;
  sellerName: string;
  quantity: number;
}

export function Cart() {
  const [items, setItems] = useState<CartItem[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem('bafco_cart') || '[]');
      setItems(stored);
    } catch {
      setItems([]);
    }
  }, []);

  const updateQuantity = (productId: string, delta: number) => {
    const updated = items.map(item => {
      if (item.productId === productId) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    });
    setItems(updated);
    localStorage.setItem('bafco_cart', JSON.stringify(updated));
    window.dispatchEvent(new Event('bafco_cart_updated'));
  };

  const removeItem = (productId: string) => {
    const updated = items.filter(item => item.productId !== productId);
    setItems(updated);
    localStorage.setItem('bafco_cart', JSON.stringify(updated));
    window.dispatchEvent(new Event('bafco_cart_updated'));
  };

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (items.length === 0) {
    return (
      <div className="container-main py-16 text-center">
        <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-400">
          <ShoppingBag className="w-10 h-10" />
        </div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Votre panier est vide</h1>
        <p className="text-gray-500 mb-6">Découvrez des milliers de produits disponibles au Bénin et en Afrique</p>
        <Link to="/recherche" className="btn btn-primary">Explorer les offres</Link>
      </div>
    );
  }

  return (
    <div className="container-main py-8 sm:py-12">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Votre Panier ({items.length})</h1>
        <Link to="/recherche" className="text-sm text-primary hover:underline flex items-center gap-1">
          <ArrowLeft className="w-4 h-4" /> Continuer mes achats
        </Link>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Items List */}
        <div className="lg:col-span-2 space-y-4">
          {items.map(item => (
            <div key={item.productId} className="card p-4 sm:p-5 flex gap-4 items-center justify-between">
              <div className="flex items-center gap-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-20 sm:w-24 sm:h-24 object-cover rounded-xl bg-gray-100"
                />
                <div>
                  <h3 className="font-semibold text-gray-900 text-sm sm:text-base line-clamp-1">{item.name}</h3>
                  <p className="text-xs text-gray-500 mt-0.5">Vendeur: {item.sellerName}</p>
                  <p className="text-primary font-bold text-sm sm:text-base mt-2">
                    {item.price.toLocaleString('fr-FR')} FCFA
                  </p>
                </div>
              </div>

              <div className="flex flex-col items-end gap-3">
                <button
                  onClick={() => removeItem(item.productId)}
                  className="text-gray-400 hover:text-red-500 p-1 transition-colors"
                  aria-label="Supprimer le produit"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
                <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden text-xs">
                  <button
                    onClick={() => updateQuantity(item.productId, -1)}
                    className="px-2.5 py-1 hover:bg-gray-100 font-bold"
                  >−</button>
                  <span className="px-3 font-semibold">{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.productId, 1)}
                    className="px-2.5 py-1 hover:bg-gray-100 font-bold"
                  >+</button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div>
          <div className="card p-6 sticky top-24">
            <h2 className="text-lg font-bold text-gray-900 mb-4 pb-3 border-b">Résumé de la commande</h2>

            <div className="space-y-3 text-sm mb-6">
              <div className="flex justify-between text-gray-600">
                <span>Sous-total</span>
                <span>{total.toLocaleString('fr-FR')} FCFA</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Frais de livraison</span>
                <span className="text-green-600 font-medium">Calculés à la caisse</span>
              </div>
              <div className="border-t pt-3 flex justify-between font-bold text-base text-gray-900">
                <span>Total Estimé</span>
                <span className="text-primary">{total.toLocaleString('fr-FR')} FCFA</span>
              </div>
            </div>

            <button
              onClick={() => navigate('/caisse')}
              className="btn btn-primary w-full py-3 text-base flex items-center justify-center gap-2 mb-4"
            >
              Procéder à la caisse <ArrowRight className="w-4 h-4" />
            </button>

            <div className="flex items-center justify-center gap-2 text-xs text-gray-500 text-center">
              <ShieldCheck className="w-4 h-4 text-green-500" />
              Paiement 100% sécurisé via Mobile Money / Carte
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
