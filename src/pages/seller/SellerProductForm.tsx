import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { categories } from '../../data/products';
import { ArrowLeft, Image, Loader2 } from 'lucide-react';

interface ProductFormData {
  name: string;
  description: string;
  price: string;
  originalPrice: string;
  category: string;
  subcategory: string;
  location: string;
  images: string[];
  tags: string[];
  inStock: boolean;
  isFeatured: boolean;
  isNew: boolean;
}

const initialData: ProductFormData = {
  name: '',
  description: '',
  price: '',
  originalPrice: '',
  category: '',
  subcategory: '',
  location: 'Cotonou, Bénin',
  images: [''],
  tags: [],
  inStock: true,
  isFeatured: false,
  isNew: false,
};

export function SellerProductForm() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const isEditing = Boolean(id);
  const [data, setData] = useState<ProductFormData>(initialData);
  const [saving, setSaving] = useState(false);
  const [errors, setErrors] = useState<Partial<ProductFormData>>({});
  const [selectedCat, setSelectedCat] = useState('');

  useEffect(() => {
    if (data.category && !selectedCat) {
      setSelectedCat(data.category);
    }
  }, [data.category, selectedCat]);

  const handleChange = (field: keyof ProductFormData, value: any) => {
    setData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: undefined }));
  };

  const handleImageChange = (index: number, url: string) => {
    const newImages = [...data.images];
    newImages[index] = url;
    setData(prev => ({ ...prev, images: newImages }));
  };

  const addImage = () => setData(prev => ({ ...prev, images: [...prev.images, ''] }));

  const removeImage = (index: number) => {
    const newImages = data.images.filter((_, i) => i !== index);
    setData(prev => ({ ...prev, images: newImages.length ? newImages : [''] }));
  };

  const validate = () => {
    const newErrors: Partial<ProductFormData> = {};
    if (!data.name.trim()) newErrors.name = 'Nom requis';
    if (!data.description.trim()) newErrors.description = 'Description requise';
    if (!data.price || Number(data.price) <= 0) newErrors.price = 'Prix valide requis';
    if (!data.category) newErrors.category = 'Catégorie requise';
    if (!data.subcategory) newErrors.subcategory = 'Sous-catégorie requise';
    if (!data.location.trim()) newErrors.location = 'Localisation requise';
    if (!data.images[0]?.trim()) newErrors.images = ['Au moins une image requise'] as string[];
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSaving(true);
    await new Promise(r => setTimeout(r, 500));
    setSaving(false);
    alert(isEditing ? 'Produit mis à jour !' : 'Produit créé !');
    navigate('/vendeur/produits');
  };

  return (
    <div className="container-main py-8">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate(-1)} className="p-2 hover:bg-gray-100 rounded-xl">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{isEditing ? 'Modifier le produit' : 'Nouveau produit'}</h1>
            <p className="text-gray-500 text-sm">Remplissez les informations pour {isEditing ? 'mettre à jour' : 'publier'} votre offre</p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="max-w-3xl mx-auto space-y-8">
        {/* Basic Info */}
        <section className="card p-6 space-y-6">
          <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
            <Image className="w-5 h-5 text-primary" /> Informations principales
          </h2>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Nom du produit *</label>
            <input
              type="text"
              value={data.name}
              onChange={e => handleChange('name', e.target.value)}
              placeholder="Ex: iPhone 15 Pro Max 256Go Titane Naturel"
              className={`input ${errors.name ? 'border-red-500' : ''}`}
              required
            />
            {errors.name && <p className="text-red-500 text-xs">{errors.name}</p>}
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Description *</label>
            <textarea
              value={data.description}
              onChange={e => handleChange('description', e.target.value)}
              rows={4}
              placeholder="Décrivez votre produit en détail (état, caractéristiques, garantie...)"
              className={`input ${errors.description ? 'border-red-500' : ''}`}
              required
            />
            {errors.description && <p className="text-red-500 text-xs">{errors.description}</p>}
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Prix (FCFA) *</label>
              <input
                type="number"
                value={data.price}
                onChange={e => handleChange('price', e.target.value)}
                placeholder="899000"
                className={`input ${errors.price ? 'border-red-500' : ''}`}
                required
              />
              {errors.price && <p className="text-red-500 text-xs">{errors.price}</p>}
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Prix barré (promo)</label>
              <input
                type="number"
                value={data.originalPrice}
                onChange={e => handleChange('originalPrice', e.target.value)}
                placeholder="1100000"
                className="input"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Catégorie *</label>
            <select
              value={data.category}
              onChange={e => { handleChange('category', e.target.value); handleChange('subcategory', ''); setSelectedCat(e.target.value); }}
              className={`input ${errors.category ? 'border-red-500' : ''}`}
              required
            >
              <option value="">Sélectionner une catégorie</option>
              {categories.map(cat => (
                <option key={cat.id} value={cat.id}>{cat.icon} {cat.name}</option>
              ))}
            </select>
            {errors.category && <p className="text-red-500 text-xs">{errors.category}</p>}
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Sous-catégorie *</label>
            <select
              value={data.subcategory}
              onChange={e => handleChange('subcategory', e.target.value)}
              className={`input ${errors.subcategory ? 'border-red-500' : ''}`}
              required
              disabled={!selectedCat}
            >
              <option value="">Sélectionner une sous-catégorie</option>
              {selectedCat && categories.find(c => c.id === selectedCat)?.subcategories.map(sub => (
                <option key={sub} value={sub}>{sub}</option>
              ))}
            </select>
            {errors.subcategory && <p className="text-red-500 text-xs">{errors.subcategory}</p>}
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Localisation *</label>
            <input
              type="text"
              value={data.location}
              onChange={e => handleChange('location', e.target.value)}
              placeholder="Ex: Cotonou, Bénin"
              className={`input ${errors.location ? 'border-red-500' : ''}`}
              required
            />
            {errors.location && <p className="text-red-500 text-xs">{errors.location}</p>}
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Tags (séparés par des virgules)</label>
            <input
              type="text"
              value={data.tags.join(', ')}
              onChange={e => handleChange('tags', e.target.value.split(',').map(t => t.trim()).filter(t => t))}
              placeholder="Apple, Smartphone, Premium, Neuf"
              className="input"
            />
            <p className="text-xs text-gray-500">Mots-clés pour la recherche, ex: Marque, Type, État</p>
          </div>
        </section>

        {/* Images */}
        <section className="card p-6 space-y-6">
          <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
            <Image className="w-5 h-5 text-primary" /> Images du produit (min 1, max 6)
          </h2>

          <div className="grid sm:grid-cols-3 gap-3" id="images-container">
            {data.images.map((img, i) => (
              <div key={i} className="relative">
                <img
                  src={img || 'https://via.placeholder.com/300x300?text=Image'}
                  alt={`Image ${i + 1}`}
                  className="w-full aspect-square object-cover rounded-xl bg-gray-100"
                />
                <input
                  type="url"
                  value={img}
                  onChange={e => handleImageChange(i, e.target.value)}
                  placeholder="URL image"
                  className="absolute inset-0 opacity-0 cursor-pointer z-10"
                />
                <button
                  type="button"
                  onClick={() => removeImage(i)}
                  className="absolute top-2 right-2 p-1.5 bg-red-500/90 text-white rounded-full hover:bg-red-600"
                  disabled={data.images.length <= 1}
                >
                  ✕
                </button>
                <span className="absolute bottom-2 left-2 bg-black/60 text-white text-xs px-2 py-0.5 rounded">
                  {i + 1}
                </span>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={addImage}
            disabled={data.images.length >= 6}
            className="btn btn-outline btn-sm"
          >
            + Ajouter une image
          </button>
        </section>

        {/* Options */}
        <section className="card p-6 space-y-4">
          <h2 className="text-lg font-bold text-gray-900">Options</h2>
          <div className="grid sm:grid-cols-3 gap-4">
            <label className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl cursor-pointer hover:bg-gray-100 transition-colors">
              <input
                type="checkbox"
                checked={data.inStock}
                onChange={e => handleChange('inStock', e.target.checked)}
                className="w-5 h-5 text-primary rounded border-gray-300 focus:ring-primary"
              />
              <span className="font-medium">En stock</span>
            </label>
            <label className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl cursor-pointer hover:bg-gray-100 transition-colors">
              <input
                type="checkbox"
                checked={data.isFeatured}
                onChange={e => handleChange('isFeatured', e.target.checked)}
                className="w-5 h-5 text-primary rounded border-gray-300 focus:ring-primary"
              />
              <span className="font-medium">Produit vedette</span>
            </label>
            <label className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl cursor-pointer hover:bg-gray-100 transition-colors">
              <input
                type="checkbox"
                checked={data.isNew}
                onChange={e => handleChange('isNew', e.target.checked)}
                className="w-5 h-5 text-primary rounded border-gray-300 focus:ring-primary"
              />
              <span className="font-medium">Nouveau</span>
            </label>
          </div>
        </section>

        {/* Actions */}
        <div className="flex gap-3 justify-end">
          <button type="button" onClick={() => navigate(-1)} className="btn btn-outline">
            Annuler
          </button>
          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving ? <><Loader2 className="w-4 h-4 animate-spin mr-2" /> Enregistrement... </> : 'Publier'}
          </button>
        </div>
      </form>
    </div>
  );
}
