import { useState, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { products, categories, searchProducts } from '../../data/products';
import { Search, Filter, Star, MapPin, Store, SlidersHorizontal, X } from 'lucide-react';

export function Recherche() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const initialCat = searchParams.get('category') || 'all';

  const [query, setQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState(initialCat);
  const [selectedLocation, setSelectedLocation] = useState('all');
  const [maxPrice, setMaxPrice] = useState<number>(1000000);
  const [sortBy, setSortBy] = useState<'relevance' | 'price-asc' | 'price-desc' | 'rating'>('relevance');
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  // Filtered products list
  const filteredProducts = useMemo(() => {
    let result = query ? searchProducts(query) : [...products];

    if (selectedCategory !== 'all') {
      result = result.filter(p => p.category === selectedCategory);
    }

    if (selectedLocation !== 'all') {
      result = result.filter(p => p.location.toLowerCase().includes(selectedLocation.toLowerCase()));
    }

    result = result.filter(p => p.price <= maxPrice);

    switch (sortBy) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      default:
        break;
    }

    return result;
  }, [query, selectedCategory, selectedLocation, maxPrice, sortBy]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchParams(query ? { q: query } : {});
  };

  return (
    <div className="container-main py-8 sm:py-12">
      {/* Header & Search Bar */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Rechercher des produits</h1>
        <p className="text-gray-600 mb-6">Explorez des milliers d'offres de nos vendeurs certifiés au Bénin et en Afrique</p>

        <form onSubmit={handleSearchSubmit} className="flex gap-2">
          <div className="relative flex-1">
            <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Que recherchez-vous ? (ex: iPhone, Robe Wax, Canapé...)"
              className="input pl-10 pr-4 py-3 text-base w-full"
            />
          </div>
          <button type="submit" className="btn btn-primary px-6">
            Rechercher
          </button>
        </form>
      </div>

      <div className="flex items-center justify-between lg:hidden mb-4">
        <button
          onClick={() => setShowMobileFilters(!showMobileFilters)}
          className="btn btn-outline btn-sm flex items-center gap-2"
        >
          <SlidersHorizontal className="w-4 h-4" />
          <span>Filtres ({filteredProducts.length} résultats)</span>
        </button>
      </div>

      <div className="grid lg:grid-cols-4 gap-8">
        {/* Sidebar Filters */}
        <aside className={`lg:block ${showMobileFilters ? 'block fixed inset-0 z-50 bg-white p-6 overflow-y-auto' : 'hidden'}`}>
          {showMobileFilters && (
            <div className="flex items-center justify-between mb-6 pb-4 border-b">
              <h2 className="text-lg font-bold">Filtres de recherche</h2>
              <button onClick={() => setShowMobileFilters(false)} className="p-2">
                <X className="w-6 h-6" />
              </button>
            </div>
          )}

          <div className="space-y-6">
            {/* Category Filter */}
            <div>
              <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                <Filter className="w-4 h-4 text-primary" /> Catégorie
              </h3>
              <div className="space-y-1.5">
                <button
                  onClick={() => setSelectedCategory('all')}
                  className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                    selectedCategory === 'all' ? 'bg-primary-light text-primary font-semibold' : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  Toutes les catégories
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`w-full text-left px-3 py-2 rounded-lg text-sm flex items-center justify-between transition-colors ${
                      selectedCategory === cat.id ? 'bg-primary-light text-primary font-semibold' : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    <span>{cat.icon} {cat.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Location Filter */}
            <div>
              <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-primary" /> Localisation
              </h3>
              <select
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="input text-sm w-full"
              >
                <option value="all">Toutes localisations</option>
                <option value="cotonou">Cotonou</option>
                <option value="porto-novo">Porto-Novo</option>
                <option value="ouidah">Ouidah</option>
                <option value="lomé">Lomé (Togo)</option>
                <option value="abidjan">Abidjan (Côte d'Ivoire)</option>
              </select>
            </div>

            {/* Price Filter */}
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Prix Max : {maxPrice.toLocaleString('fr-FR')} FCFA</h3>
              <input
                type="range"
                min={5000}
                max={1000000}
                step={10000}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-primary cursor-pointer"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>5 000 F</span>
                <span>1 000 000 F</span>
              </div>
            </div>
          </div>
        </aside>

        {/* Results Section */}
        <div className="lg:col-span-3">
          {/* Sorting Header */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-gray-100">
            <p className="text-sm text-gray-600">
              <span className="font-semibold text-gray-900">{filteredProducts.length}</span> produit(s) trouvé(s)
            </p>
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-500">Trier par :</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="input py-1.5 px-3 text-sm w-auto"
              >
                <option value="relevance">Pertinence</option>
                <option value="price-asc">Prix croissant</option>
                <option value="price-desc">Prix décroissant</option>
                <option value="rating">Meilleures notes</option>
              </select>
            </div>
          </div>

          {/* Product Grid */}
          {filteredProducts.length === 0 ? (
            <div className="text-center py-16 bg-gray-50 rounded-2xl p-8">
              <span className="text-5xl block mb-4">🔍</span>
              <h3 className="text-lg font-bold text-gray-900 mb-1">Aucun produit trouvé</h3>
              <p className="text-gray-500 text-sm mb-6">Essayez de modifier vos mots-clés ou réinitialisez les filtres.</p>
              <button
                onClick={() => { setQuery(''); setSelectedCategory('all'); setSelectedLocation('all'); setMaxPrice(1000000); }}
                className="btn btn-outline btn-sm"
              >
                Réinitialiser tous les filtres
              </button>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((p) => (
                <Link
                  key={p.id}
                  to={`/offre/${p.id}`}
                  className="card hover:shadow-lg transition-all flex flex-col justify-between group overflow-hidden"
                >
                  <div>
                    <div className="relative aspect-square overflow-hidden bg-gray-100">
                      <img
                        src={p.images[0]}
                        alt={p.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        loading="lazy"
                      />
                      {p.isNew && (
                        <span className="absolute top-2 left-2 badge badge-success text-xs shadow-sm">
                          Nouveau
                        </span>
                      )}
                    </div>
                    <div className="p-4">
                      <div className="flex items-center gap-1 text-xs text-amber-500 mb-1 font-semibold">
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        <span>{p.rating}</span>
                        <span className="text-gray-400">({p.reviewCount})</span>
                      </div>
                      <h3 className="font-semibold text-gray-900 text-sm line-clamp-2 group-hover:text-primary transition-colors">
                        {p.name}
                      </h3>
                      <p className="text-xs text-gray-500 flex items-center gap-1 mt-1">
                        <Store className="w-3 h-3" /> {p.sellerName}
                      </p>
                    </div>
                  </div>
                  <div className="p-4 pt-0 flex items-center justify-between border-t border-gray-50 mt-2">
                    <div>
                      <span className="text-lg font-bold text-primary">
                        {p.price.toLocaleString('fr-FR')} FCFA
                      </span>
                      {p.originalPrice && (
                        <span className="text-xs text-gray-400 line-through block">
                          {p.originalPrice.toLocaleString('fr-FR')} FCFA
                        </span>
                      )}
                    </div>
                    <span className="btn btn-sm btn-primary">Voir</span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
