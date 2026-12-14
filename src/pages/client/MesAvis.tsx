import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Star, Edit, Trash2, Check, Eye } from 'lucide-react';

const mockReviews = [
  {
    id: 'rev-1',
    productId: '1',
    productName: 'iPhone 15 Pro Max 256Go',
    productImage: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400',
    seller: 'TechStore Bénin',
    rating: 5,
    title: 'Excellent produit, livraison rapide',
    comment: 'L\'iPhone est arrivé en parfait état, bien emballé. La livraison a pris 2 jours seulement. Le vendeur a été très réactif aux messages. Je recommande vivement cette boutique.',
    date: '2024-01-12',
    status: 'published',
    helpful: 12,
  },
  {
    id: 'rev-2',
    productId: '3',
    productName: 'Robe Africaine Wax Premium',
    productImage: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400',
    seller: 'AfroChic Mode',
    rating: 4,
    title: 'Très belle robe, taille un peu grande',
    comment: 'La qualité du tissu est excellente, les motifs sont magnifiques. Par contre la taille est un peu grande, j\'aurais dû prendre une taille en dessous. Le vendeur a proposé un échange rapide.',
    date: '2024-01-08',
    status: 'published',
    helpful: 5,
  },
  {
    id: 'rev-3',
    productId: '5',
    productName: 'Sac à Main Cuir Artisanal',
    productImage: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400',
    seller: 'Marocain Design',
    rating: 5,
    title: 'Magnifique sac, cuir de qualité',
    comment: 'Un vrai travail artisanal. Le cuir sent bon, les finitions sont parfaites. J\'ai reçu beaucoup de compliments. Livraison soignée avec un petit mot du vendeur.',
    date: '2024-01-03',
    status: 'pending',
    helpful: 0,
  },
];

const mockProductsToReview = [
  {
    id: '2',
    name: 'MacBook Air M2 13"',
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400',
    seller: 'TechStore Bénin',
    orderId: 'CMD-2024-003',
    orderDate: '2024-01-05',
  },
];

export function MesAvis() {
  const [activeTab, setActiveTab] = useState<'published' | 'pending' | 'to-write'>('published');
  const [editingReview, setEditingReview] = useState<string | null>(null);
  const [editForm, setEditForm] = useState({ rating: 0, title: '', comment: '' });
  const [showWriteModal, setShowWriteModal] = useState<string | null>(null);
  const [writeForm, setWriteForm] = useState({ rating: 0, title: '', comment: '' });

  const handleEdit = (review: typeof mockReviews[0]) => {
    setEditingReview(review.id);
    setEditForm({ rating: review.rating, title: review.title, comment: review.comment });
  };

  const handleSaveEdit = (_reviewId: string) => {
    alert('Avis mis à jour !');
    setEditingReview(null);
  };

  const handleCancelEdit = () => {
    setEditingReview(null);
  };

  const handleDelete = (_reviewId: string) => {
    if (confirm('Supprimer cet avis ?')) {
      alert('Avis supprimé');
    }
  };

  const handleWriteReview = (productId: string) => {
    setShowWriteModal(productId);
    setWriteForm({ rating: 0, title: '', comment: '' });
  };

  const handleSubmitWrite = () => {
    if (writeForm.rating === 0) return alert('Veuillez donner une note');
    if (!writeForm.title.trim()) return alert('Titre requis');
    if (!writeForm.comment.trim()) return alert('Commentaire requis');
    alert('Avis soumis pour modération !');
    setShowWriteModal(null);
  };

  const StarRating = ({ rating, max = 5, onClick, interactive = false, size = 20 }: {
    rating: number;
    max?: number;
    onClick?: (val: number) => void;
    interactive?: boolean;
    size?: number;
  }) => (
    <div className="flex items-center gap-1">
      {[...Array(max)].map((_, i) => (
        <button
          key={i}
          onClick={() => interactive && onClick?.(i + 1)}
          disabled={!interactive}
          className="p-0.5 hover:scale-110 transition-transform"
          aria-label={`${i + 1} étoile`}
        >
          <Star
            className={`w-${size/4} h-${size/4} ${i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
            style={{ width: size, height: size }}
          />
        </button>
      ))}
    </div>
  );

  return (
    <div className="container-main py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Mes avis</h1>

      {/* Tabs */}
      <div className="flex gap-1 mb-6 bg-gray-100 p-1 rounded-xl">
        <button
          onClick={() => setActiveTab('published')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            activeTab === 'published' ? 'bg-white text-primary shadow-sm' : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Publiés ({mockReviews.filter(r => r.status === 'published').length})
        </button>
        <button
          onClick={() => setActiveTab('pending')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            activeTab === 'pending' ? 'bg-white text-primary shadow-sm' : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          En attente ({mockReviews.filter(r => r.status === 'pending').length})
        </button>
        <button
          onClick={() => setActiveTab('to-write')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            activeTab === 'to-write' ? 'bg-white text-primary shadow-sm' : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          À écrire ({mockProductsToReview.length})
        </button>
      </div>

      {/* Published Reviews */}
      {activeTab === 'published' && (
        <div className="space-y-4">
          {mockReviews.filter(r => r.status === 'published').map(review => (
            <div key={review.id} className="card p-5">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative w-20 h-20 sm:w-24 sm:h-24 flex-shrink-0 rounded-xl overflow-hidden">
                  <img src={review.productImage} alt={review.productName} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <Link to={`/offre/${review.productId}`} className="font-semibold text-gray-900 hover:text-primary">
                        {review.productName}
                      </Link>
                      <p className="text-sm text-gray-500">{review.seller}</p>
                    </div>
                    <span className="badge badge-success">Publié</span>
                  </div>
                  <StarRating rating={review.rating} size={18} />
                  <p className="font-medium text-gray-900 mt-2">{review.title}</p>
                  <p className="text-gray-600 text-sm mt-1 line-clamp-2">{review.comment}</p>
                  <div className="flex items-center gap-4 mt-3 text-xs text-gray-500">
                    <span>{new Date(review.date).toLocaleDateString('fr-FR')}</span>
                    <span className="flex items-center gap-1"><Eye className="w-3 h-3" /> {review.helpful} utiles</span>
                  </div>
                  <div className="flex gap-2 mt-3">
                    <button onClick={() => handleEdit(review)} className="btn btn-outline btn-sm">
                      <Edit className="w-4 h-4 mr-1" /> Modifier
                    </button>
                    <button onClick={() => handleDelete(review.id)} className="btn btn-outline btn-sm text-red-600 border-red-200 hover:bg-red-50">
                      <Trash2 className="w-4 h-4 mr-1" /> Supprimer
                    </button>
                  </div>
                </div>
              </div>
              {editingReview === review.id && (
                <div className="mt-4 p-4 bg-primary-light rounded-xl space-y-3">
                  <div>
                    <label className="block text-sm font-medium mb-2">Note</label>
                    <StarRating rating={editForm.rating} onClick={v => setEditForm(p => ({ ...p, rating: v }))} interactive size={24} />
                  </div>
                  <input
                    value={editForm.title}
                    onChange={e => setEditForm(p => ({ ...p, title: e.target.value }))}
                    placeholder="Titre de l'avis"
                    className="input"
                  />
                  <textarea
                    value={editForm.comment}
                    onChange={e => setEditForm(p => ({ ...p, comment: e.target.value }))}
                    rows={3}
                    placeholder="Votre commentaire"
                    className="input"
                  />
                  <div className="flex gap-2 justify-end">
                    <button onClick={handleCancelEdit} className="btn btn-outline btn-sm">Annuler</button>
                    <button onClick={() => handleSaveEdit(review.id)} className="btn btn-primary btn-sm">
                      <Check className="w-4 h-4 mr-1" /> Enregistrer
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}

          {mockReviews.filter(r => r.status === 'published').length === 0 && (
            <div className="card p-12 text-center">
              <Star className="w-16 h-16 mx-auto text-gray-300 mb-4" />
              <h2 className="text-xl font-semibold text-gray-900 mb-2">Aucun avis publié</h2>
              <p className="text-gray-500">Vos avis publiés apparaîtront ici après modération.</p>
            </div>
          )}
        </div>
      )}

      {/* Pending Reviews */}
      {activeTab === 'pending' && (
        <div className="space-y-4">
          {mockReviews.filter(r => r.status === 'pending').map(review => (
            <div key={review.id} className="card p-5 border-warning">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative w-20 h-20 sm:w-24 sm:h-24 flex-shrink-0 rounded-xl overflow-hidden">
                  <img src={review.productImage} alt={review.productName} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <Link to={`/offre/${review.productId}`} className="font-semibold text-gray-900 hover:text-primary">
                        {review.productName}
                      </Link>
                      <p className="text-sm text-gray-500">{review.seller}</p>
                    </div>
                    <span className="badge badge-warning">En modération</span>
                  </div>
                  <StarRating rating={review.rating} size={18} />
                  <p className="font-medium text-gray-900 mt-2">{review.title}</p>
                  <p className="text-gray-600 text-sm mt-1 line-clamp-2">{review.comment}</p>
                  <p className="text-xs text-gray-500 mt-3">Soumis le {new Date(review.date).toLocaleDateString('fr-FR')} • En cours de vérification</p>
                  <div className="flex gap-2 mt-3">
                    <button onClick={() => handleEdit(review)} className="btn btn-outline btn-sm">
                      <Edit className="w-4 h-4 mr-1" /> Modifier
                    </button>
                    <button onClick={() => handleDelete(review.id)} className="btn btn-outline btn-sm text-red-600 border-red-200 hover:bg-red-50">
                      <Trash2 className="w-4 h-4 mr-1" /> Supprimer
                    </button>
                  </div>
                </div>
              </div>
              {editingReview === review.id && (
                <div className="mt-4 p-4 bg-warning/20 rounded-xl space-y-3">
                  <div>
                    <label className="block text-sm font-medium mb-2">Note</label>
                    <StarRating rating={editForm.rating} onClick={v => setEditForm(p => ({ ...p, rating: v }))} interactive size={24} />
                  </div>
                  <input
                    value={editForm.title}
                    onChange={e => setEditForm(p => ({ ...p, title: e.target.value }))}
                    placeholder="Titre de l'avis"
                    className="input"
                  />
                  <textarea
                    value={editForm.comment}
                    onChange={e => setEditForm(p => ({ ...p, comment: e.target.value }))}
                    rows={3}
                    placeholder="Votre commentaire"
                    className="input"
                  />
                  <div className="flex gap-2 justify-end">
                    <button onClick={handleCancelEdit} className="btn btn-outline btn-sm">Annuler</button>
                    <button onClick={() => handleSaveEdit(review.id)} className="btn btn-primary btn-sm">
                      <Check className="w-4 h-4 mr-1" /> Enregistrer
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}

          {mockReviews.filter(r => r.status === 'pending').length === 0 && (
            <div className="card p-12 text-center">
              <Star className="w-16 h-16 mx-auto text-gray-300 mb-4" />
              <h2 className="text-xl font-semibold text-gray-900 mb-2">Aucun avis en attente</h2>
              <p className="text-gray-500">Vos avis soumis apparaîtront ici pendant la modération.</p>
            </div>
          )}
        </div>
      )}

      {/* Products to Review */}
      {activeTab === 'to-write' && (
        <div className="space-y-4">
          {mockProductsToReview.map(product => (
            <div key={product.id} className="card p-5">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative w-20 h-20 sm:w-24 sm:h-24 flex-shrink-0 rounded-xl overflow-hidden">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <Link to={`/offre/${product.id}`} className="font-semibold text-gray-900 hover:text-primary">
                    {product.name}
                  </Link>
                  <p className="text-sm text-gray-500">{product.seller}</p>
                  <p className="text-xs text-gray-500 mt-1">Commande {product.orderId} du {new Date(product.orderDate).toLocaleDateString('fr-FR')}</p>
                  <span className="inline-block mt-2 badge badge-primary">Peut être évalué</span>
                </div>
                <button
                  onClick={() => handleWriteReview(product.id)}
                  className="btn btn-primary self-start"
                >
                  <Star className="w-4 h-4 mr-2 fill-current" /> Écrire un avis
                </button>
              </div>
            </div>
          ))}

          {mockProductsToReview.length === 0 && (
            <div className="card p-12 text-center">
              <Star className="w-16 h-16 mx-auto text-gray-300 mb-4" />
              <h2 className="text-xl font-semibold text-gray-900 mb-2">Tous vos avis sont à jour</h2>
              <p className="text-gray-500">Vous avez déjà évalué tous vos achats livrés.</p>
            </div>
          )}
        </div>
      )}

      {/* Write Review Modal */}
      {showWriteModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={() => setShowWriteModal(null)}>
          <div className="bg-white rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            <div className="p-6 border-b">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold">Écrire un avis</h2>
                <button onClick={() => setShowWriteModal(null)} className="p-1 hover:bg-gray-100 rounded-xl">✕</button>
              </div>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Votre note</label>
                <StarRating rating={writeForm.rating} onClick={v => setWriteForm(p => ({ ...p, rating: v }))} interactive size={32} />
              </div>
              <input
                value={writeForm.title}
                onChange={e => setWriteForm(p => ({ ...p, title: e.target.value }))}
                placeholder="Titre de votre avis"
                className="input"
              />
              <textarea
                value={writeForm.comment}
                onChange={e => setWriteForm(p => ({ ...p, comment: e.target.value }))}
                rows={4}
                placeholder="Partagez votre expérience..."
                className="input"
              />
              <div className="flex gap-3 pt-4">
                <button onClick={() => setShowWriteModal(null)} className="btn btn-outline flex-1">Annuler</button>
                <button onClick={handleSubmitWrite} className="btn btn-primary flex-1">
                  <Check className="w-4 h-4 mr-2" /> Publier
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
