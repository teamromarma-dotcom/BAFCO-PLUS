import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getProductById, getRelatedProducts } from '../../data/products';
import { useAuth } from '../../context/AuthContext';
import { Star, MapPin, Store, Heart, ShoppingBag, ShieldCheck, Truck, RotateCcw, ArrowLeft, Check, MessageCircle } from 'lucide-react';

export function Offre() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const product = id ? getProductById(id) : undefined;
  const [selectedImage, setSelectedImage] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  if (!product) {
    return (
      <div className="container-main py-16 text-center">
        <span className="text-6xl block mb-4">🤔</span>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Produit introuvable</h1>
        <p className="text-gray-500 mb-6">Cette offre n'existe plus ou a été retirée.</p>
        <Link to="/recherche" className="btn btn-primary">Retour à la recherche</Link>
      </div>
    );
  }

  const related = getRelatedProducts(product.id, product.category);
  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const handleAddToCart = () => {
    try {
      const cart = JSON.parse(localStorage.getItem('bafco_cart') || '[]');
      const existing = cart.find((item: any) => item.productId === product.id);
      if (existing) {
        existing.quantity += quantity;
      } else {
        cart.push({
          productId: product.id,
          name: product.name,
          price: product.price,
          image: product.images[0],
          sellerName: product.sellerName,
          quantity,
        });
      }
      localStorage.setItem('bafco_cart', JSON.stringify(cart));
      window.dispatchEvent(new Event('bafco_cart_updated'));
      setAdded(true);
      setTimeout(() => setAdded(false), 2000);
    } catch {
      // ignore storage errors
    }
  };

  const handleBuyNow = () => {
    handleAddToCart();
    navigate(user ? '/panier' : '/connexion');
  };

  const toggleFavorite = () => {
    if (!user) { navigate('/connexion'); return; }
    try {
      const favs = JSON.parse(localStorage.getItem('bafco_favorites') || '[]');
      const newFavs = isFavorite ? favs.filter((f: string) => f !== product.id) : [...favs, product.id];
      localStorage.setItem('bafco_favorites', JSON.stringify(newFavs));
      window.dispatchEvent(new Event('bafco_favorites_updated'));
      setIsFavorite(!isFavorite);
    } catch {
      // ignore storage errors
    }
  };

  return (
    <div className="container-main py-6 sm:py-10">
      {/* Breadcrumb */}
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-sm text-gray-500 hover:text-primary mb-6 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Retour
      </button>

      <div className="grid lg:grid-cols-2 gap-10 mb-16">
        {/* Images */}
        <div>
          <div className="relative aspect-square rounded-2xl overflow-hidden bg-gray-100 mb-3">
            <img
              src={product.images[selectedImage]}
              alt={product.name}
              className="w-full h-full object-cover"
            />
            {discount > 0 && (
              <span className="absolute top-4 left-4 bg-red-500 text-white text-sm font-bold px-3 py-1.5 rounded-full shadow">
                -{discount}%
              </span>
            )}
            <button
              onClick={toggleFavorite}
              className="absolute top-4 right-4 p-2.5 bg-white/90 backdrop-blur rounded-full shadow hover:scale-110 transition-transform"
              aria-label="Ajouter aux favoris"
            >
              <Heart className={`w-5 h-5 ${isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-600'}`} />
            </button>
          </div>
          {product.images.length > 1 && (
            <div className="flex gap-3">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-all ${
                    selectedImage === i ? 'border-primary' : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt={`${product.name} ${i + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info & Purchase */}
        <div className="flex flex-col">
          <div className="flex items-center gap-2 mb-3">
            <span className="badge badge-primary-light text-xs">
              {product.subcategory}
            </span>
            {product.isNew && <span className="badge badge-success text-xs">Nouveau</span>}
            {product.inStock ? (
              <span className="text-xs text-green-600 font-semibold flex items-center gap-1">
                <Check className="w-3.5 h-3.5" /> En stock
              </span>
            ) : (
              <span className="text-xs text-red-500 font-semibold">Rupture de stock</span>
            )}
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">{product.name}</h1>

          <div className="flex items-center gap-4 mb-4">
            <div className="flex items-center gap-1 text-sm">
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              <span className="font-bold text-gray-900">{product.rating}</span>
              <span className="text-gray-400">({product.reviewCount} avis)</span>
            </div>
            <span className="text-gray-300">|</span>
            <p className="text-sm text-gray-500 flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5" /> {product.location}
            </p>
          </div>

          <div className="mb-6">
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-bold text-primary">
                {product.price.toLocaleString('fr-FR')} FCFA
              </span>
              {product.originalPrice && (
                <span className="text-lg text-gray-400 line-through">
                  {product.originalPrice.toLocaleString('fr-FR')} FCFA
                </span>
              )}
            </div>
          </div>

          <p className="text-gray-600 leading-relaxed mb-6">{product.description}</p>

          <div className="flex flex-wrap gap-2 mb-6">
            {product.tags.map(tag => (
              <span key={tag} className="px-3 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                #{tag}
              </span>
            ))}
          </div>

          {/* Quantity + Actions */}
          <div className="flex items-center gap-3 mb-4">
            <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden">
              <button
                onClick={() => setQuantity(q => Math.max(1, q - 1))}
                className="px-4 py-3 hover:bg-gray-50 text-gray-600 font-bold"
              >−</button>
              <span className="px-4 py-3 font-semibold text-gray-900 min-w-[3rem] text-center">{quantity}</span>
              <button
                onClick={() => setQuantity(q => q + 1)}
                className="px-4 py-3 hover:bg-gray-50 text-gray-600 font-bold"
              >+</button>
            </div>
            <button
              onClick={handleAddToCart}
              disabled={!product.inStock}
              className="btn btn-outline flex-1 flex items-center justify-center gap-2"
            >
              {added ? <><Check className="w-4 h-4" /> Ajouté !</> : <><ShoppingBag className="w-4 h-4" /> Panier</>}
            </button>
          </div>

          <button
            onClick={handleBuyNow}
            disabled={!product.inStock}
            className="btn btn-primary w-full py-3.5 text-base mb-6"
          >
            Acheter maintenant
          </button>

          {/* Seller card */}
          <Link
            to={`/profil/${product.sellerId}`}
            className="card p-4 flex items-center justify-between hover:shadow-md transition-shadow"
          >
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-primary-light flex items-center justify-center text-primary font-bold">
                {product.sellerName.charAt(0)}
              </div>
              <div>
                <p className="font-semibold text-gray-900 text-sm flex items-center gap-1">
                  {product.sellerName} <ShieldCheck className="w-4 h-4 text-green-500" />
                </p>
                <p className="text-xs text-gray-500 flex items-center gap-1">
                  <Store className="w-3 h-3" /> Boutique certifiée
                </p>
              </div>
            </div>
            <MessageCircle className="w-5 h-5 text-gray-400" />
          </Link>
        </div>
      </div>

      {/* Reassurance */}
      <div className="grid sm:grid-cols-3 gap-4 mb-16">
        {[
          { icon: <Truck className="w-6 h-6" />, title: 'Livraison rapide', desc: 'Suivi en temps réel partout au Bénin' },
          { icon: <ShieldCheck className="w-6 h-6" />, title: 'Paiement sécurisé', desc: 'Mobile Money, cartes et espèces' },
          { icon: <RotateCcw className="w-6 h-6" />, title: 'Retour 7 jours', desc: 'Satisfait ou remboursé' },
        ].map(item => (
          <div key={item.title} className="card p-5 flex items-start gap-4">
            <div className="p-2.5 bg-primary-light text-primary rounded-xl">{item.icon}</div>
            <div>
              <p className="font-semibold text-gray-900 text-sm">{item.title}</p>
              <p className="text-xs text-gray-500">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Related products */}
      {related.length > 0 && (
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-6">Produits similaires</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {related.map(p => (
              <Link key={p.id} to={`/offre/${p.id}`} className="card overflow-hidden group">
                <div className="aspect-square bg-gray-100 overflow-hidden">
                  <img
                    src={p.images[0]}
                    alt={p.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-sm text-gray-900 line-clamp-1">{p.name}</h3>
                  <p className="text-primary font-bold mt-1">{p.price.toLocaleString('fr-FR')} FCFA</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
