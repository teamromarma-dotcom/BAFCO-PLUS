import { useState } from 'react';
import { CreditCard, Plus, Trash2, Check, Clock, Shield } from 'lucide-react';

const mockPaymentMethods = [
  {
    id: 'pm-1',
    type: 'card',
    brand: 'Visa',
    last4: '4242',
    expiryMonth: 12,
    expiryYear: 2027,
    holderName: 'Jean Dupont',
    isDefault: true,
    addedAt: '2023-11-15',
  },
  {
    id: 'pm-2',
    type: 'card',
    brand: 'Mastercard',
    last4: '5555',
    expiryMonth: 6,
    expiryYear: 2025,
    holderName: 'Jean Dupont',
    isDefault: false,
    addedAt: '2024-01-10',
  },
  {
    id: 'pm-3',
    type: 'mobile_money',
    provider: 'MTN Mobile Money',
    phone: '+229 97 12 34 56',
    holderName: 'Jean Dupont',
    isDefault: false,
    addedAt: '2024-02-20',
  },
];

const mockTransactions = [
  {
    id: 'txn-1',
    orderId: 'CMD-2024-001',
    amount: 1250000,
    currency: 'XOF',
    status: 'completed',
    method: 'Visa •••• 4242',
    date: '2024-01-12T14:30:00',
    type: 'payment',
  },
  {
    id: 'txn-2',
    orderId: 'CMD-2024-002',
    amount: 45000,
    currency: 'XOF',
    status: 'completed',
    method: 'MTN Mobile Money',
    date: '2024-01-10T09:15:00',
    type: 'payment',
  },
  {
    id: 'txn-3',
    orderId: 'CMD-2024-003',
    amount: 899000,
    currency: 'XOF',
    status: 'refunded',
    method: 'Visa •••• 4242',
    date: '2024-01-08T16:45:00',
    type: 'refund',
  },
  {
    id: 'txn-4',
    orderId: 'CMD-2024-004',
    amount: 320000,
    currency: 'XOF',
    status: 'pending',
    method: 'Mastercard •••• 5555',
    date: '2024-01-05T11:20:00',
    type: 'payment',
  },
];

const statusLabels: Record<string, { label: string; class: string }> = {
  completed: { label: 'Réussi', class: 'badge-success' },
  pending: { label: 'En attente', class: 'badge-warning' },
  refunded: { label: 'Remboursé', class: 'badge-info' },
  failed: { label: 'Échoué', class: 'badge-danger' },
  cancelled: { label: 'Annulé', class: 'badge-gray' },
};

export function MesPaiements() {
  const [activeTab, setActiveTab] = useState<'methods' | 'history'>('methods');
  const [showAddModal, setShowAddModal] = useState(false);
  const [newCardForm, setNewCardForm] = useState({
    number: '',
    expiry: '',
    cvc: '',
    holderName: '',
    setDefault: false,
  });
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [_deletingId, _setDeletingId] = useState<string | null>(null);

  const formatCardNumber = (num: string) => num.replace(/\s/g, '').replace(/(.{4})/g, '$1 ').trim();
  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setNewCardForm(p => ({ ...p, number: formatCardNumber(e.target.value) }));
  };

  const formatExpiry = (exp: string) => exp.replace(/\s/g, '').replace(/(\d{2})(\d)/, '$1/$2');
  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setNewCardForm(p => ({ ...p, expiry: formatExpiry(e.target.value) }));
  };

  const getCardBrand = (number: string) => {
    const clean = number.replace(/\s/g, '');
    if (/^4/.test(clean)) return 'Visa';
    if (/^5[1-5]/.test(clean)) return 'Mastercard';
    if (/^3[47]/.test(clean)) return 'American Express';
    return 'Carte';
  };

  const handleAddCard = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCardForm.number || !newCardForm.expiry || !newCardForm.cvc || !newCardForm.holderName) {
      return alert('Tous les champs sont requis');
    }
    const brand = getCardBrand(newCardForm.number);
    const last4 = newCardForm.number.replace(/\s/g, '').slice(-4);
    const [month, year] = newCardForm.expiry.split('/');
    const newMethod = {
      id: `pm-${Date.now()}`,
      type: 'card',
      brand,
      last4,
      expiryMonth: parseInt(month),
      expiryYear: parseInt('20' + year),
      holderName: newCardForm.holderName,
      isDefault: newCardForm.setDefault || mockPaymentMethods.length === 0,
      addedAt: new Date().toISOString().split('T')[0],
    };
    mockPaymentMethods.push(newMethod);
    alert('Carte ajoutée avec succès !');
    setShowAddModal(false);
    setNewCardForm({ number: '', expiry: '', cvc: '', holderName: '', setDefault: false });
  };

  const handleRemoveCard = (id: string) => {
    if (confirm('Supprimer ce moyen de paiement ?')) {
      const index = mockPaymentMethods.findIndex(m => m.id === id);
      if (index !== -1) {
        const wasDefault = mockPaymentMethods[index].isDefault;
        mockPaymentMethods.splice(index, 1);
        if (wasDefault && mockPaymentMethods.length > 0) {
          mockPaymentMethods[0].isDefault = true;
        }
        alert('Moyen de paiement supprimé');
      }
    }
  };

  const handleSetDefault = (id: string) => {
    mockPaymentMethods.forEach(m => m.isDefault = m.id === id);
  };

  const isExpired = (month: number, year: number) => {
    const now = new Date();
    return year < now.getFullYear() || (year === now.getFullYear() && month <= now.getMonth());
  };

  return (
    <div className="container-main py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Moyens de paiement</h1>

      {/* Tabs */}
      <div className="flex gap-1 mb-6 bg-gray-100 p-1 rounded-xl">
        <button
          onClick={() => setActiveTab('methods')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            activeTab === 'methods' ? 'bg-white text-primary shadow-sm' : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Mes cartes & comptes ({mockPaymentMethods.length})
        </button>
        <button
          onClick={() => setActiveTab('history')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            activeTab === 'history' ? 'bg-white text-primary shadow-sm' : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Historique transactions
        </button>
      </div>

      {/* Payment Methods Tab */}
      {activeTab === 'methods' && (
        <div className="space-y-6">
          {/* Add New Payment Method */}
          <button
            onClick={() => setShowAddModal(true)}
            className="w-full btn btn-outline border-dashed hover:border-primary hover:text-primary"
          >
            <Plus className="w-5 h-5 mr-2" /> Ajouter un moyen de paiement
          </button>

          {/* Cards Grid */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {mockPaymentMethods.map(method => {
              const expired = method.type === 'card' && isExpired(
                method.expiryMonth as number,
                method.expiryYear as number
              );
              return (
                <div
                  key={method.id}
                  className={`card p-5 relative ${method.isDefault ? 'ring-2 ring-primary' : ''} ${expired ? 'opacity-75' : ''}`}
                >
                  {method.isDefault && (
                    <span className="absolute top-3 right-3 badge badge-primary text-xs">Par défaut</span>
                  )}
                  {expired && (
                    <span className="absolute top-3 right-3 badge badge-warning text-xs">Expirée</span>
                  )}

                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      {method.type === 'card' ? (
                        <div className="w-14 h-9 rounded-lg bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center text-white font-bold text-xl">
                          {method.brand === 'Visa' && 'VISA'}
                          {method.brand === 'Mastercard' && 'MC'}
                          {method.brand === 'American Express' && 'AMEX'}
                        </div>
                      ) : (
                        <div className="w-14 h-9 rounded-lg bg-gradient-to-br from-yellow-500 to-orange-500 flex items-center justify-center">
                          <Shield className="w-6 h-6 text-white" />
                        </div>
                      )}
                      <div>
                        <p className="font-medium text-gray-900">
                          {method.type === 'card' ? `${method.brand} •••• ${method.last4}` : method.provider}
                        </p>
                        {method.type === 'card' && (
                          <p className="text-sm text-gray-500">
                            Expire {(method.expiryMonth as number).toString().padStart(2, '0')}/{(method.expiryYear as number).toString().slice(-2)}
                            {expired && ' <span className="text-warning">(Expirée)</span>'}
                          </p>
                        )}
                        {method.type === 'mobile_money' && (
                          <p className="text-sm text-gray-500">{method.phone}</p>
                        )}
                      </div>
                    </div>
                    <div className="flex gap-1">
                      {!method.isDefault && (
                        <button
                          onClick={() => handleSetDefault(method.id)}
                          className="p-2 hover:bg-gray-100 rounded-lg text-gray-500 transition-colors"
                          title="Définir par défaut"
                        >
                          <Check className="w-4 h-4" />
                        </button>
                      )}
                      <button
                        onClick={() => handleRemoveCard(method.id)}
                        disabled={method.isDefault && mockPaymentMethods.length === 1}
                        className="p-2 hover:bg-red-50 text-red-500 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        title="Supprimer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <div className="text-xs text-gray-500 pt-3 border-t">
                    Ajouté le {new Date(method.addedAt).toLocaleDateString('fr-FR')}
                    <span className="mx-2">•</span>
                    Titulaire: {method.holderName}
                  </div>
                </div>
              );
            })}
          </div>

          {mockPaymentMethods.length === 0 && (
            <div className="card p-12 text-center">
              <CreditCard className="w-16 h-16 mx-auto text-gray-300 mb-4" />
              <h2 className="text-xl font-semibold text-gray-900 mb-2">Aucun moyen de paiement</h2>
              <p className="text-gray-500 mb-4">Ajoutez une carte bancaire ou un compte Mobile Money pour payer plus rapidement.</p>
              <button onClick={() => setShowAddModal(true)} className="btn btn-primary">
                <Plus className="w-4 h-4 mr-2" /> Ajouter ma première carte
              </button>
            </div>
          )}

          {/* Security Notice */}
          <div className="card p-5 bg-primary-light border-primary/20">
            <div className="flex items-start gap-3">
              <Shield className="w-6 h-6 text-primary mt-0.5 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-primary mb-1">Sécurité de vos paiements</h3>
                <p className="text-sm text-gray-700">
                  Vos informations bancaires sont chiffrées et stockées de manière sécurisée.
                  Nous ne conservons jamais votre code CVV complet. Les paiements sont traités par
                  nos partenaires certifiés PCI-DSS.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Transaction History Tab */}
      {activeTab === 'history' && (
        <div className="space-y-4">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left text-sm text-gray-500 border-b">
                  <th className="pb-3 font-medium">Date</th>
                  <th className="pb-3 font-medium">Commande</th>
                  <th className="pb-3 font-medium">Type</th>
                  <th className="pb-3 font-medium text-right">Montant</th>
                  <th className="pb-3 font-medium">Moyen</th>
                  <th className="pb-3 font-medium text-center">Statut</th>
                </tr>
              </thead>
              <tbody>
                {mockTransactions.map(txn => (
                  <tr key={txn.id} className="border-b hover:bg-gray-50">
                    <td className="py-4 text-sm text-gray-900">
                      {new Date(txn.date).toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit', year: 'numeric' })}
                      <br />
                      <span className="text-xs text-gray-500">
                        {new Date(txn.date).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </td>
                    <td className="py-4">
                      <span className="font-medium text-gray-900">{txn.orderId}</span>
                    </td>
                    <td className="py-4">
                      <span className={`badge ${txn.type === 'refund' ? 'badge-info' : 'badge-gray'}`}>
                        {txn.type === 'refund' ? 'Remboursement' : 'Paiement'}
                      </span>
                    </td>
                    <td className="py-4 text-right font-medium text-gray-900">
                      {txn.type === 'refund' ? '+' : '-'}
                      {txn.amount.toLocaleString()} {txn.currency}
                    </td>
                    <td className="py-4 text-sm text-gray-600">{txn.method}</td>
                    <td className="py-4 text-center">
                      <span className={statusLabels[txn.status].class}>
                        {statusLabels[txn.status].label}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {mockTransactions.length === 0 && (
            <div className="card p-12 text-center">
              <Clock className="w-16 h-16 mx-auto text-gray-300 mb-4" />
              <h2 className="text-xl font-semibold text-gray-900 mb-2">Aucune transaction</h2>
              <p className="text-gray-500">Vos paiements et remboursements apparaîtront ici.</p>
            </div>
          )}

          <div className="flex justify-end text-sm text-gray-500">
            <span>Affichage de {mockTransactions.length} transactions</span>
          </div>
        </div>
      )}

      {/* Add Card Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={() => setShowAddModal(false)}>
          <div className="bg-white rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            <form onSubmit={handleAddCard} className="p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold">Ajouter une carte</h2>
                <button type="button" onClick={() => setShowAddModal(false)} className="p-1 hover:bg-gray-100 rounded-xl">✕</button>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Numéro de carte</label>
                <input
                  type="text"
                  value={newCardForm.number}
                  onChange={handleCardNumberChange}
                  placeholder="1234 5678 9012 3456"
                  maxLength={19}
                  className="input font-mono text-lg"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Date d'expiration</label>
                  <input
                    type="text"
                    value={newCardForm.expiry}
                    onChange={handleExpiryChange}
                    placeholder="MM/AA"
                    maxLength={5}
                    className="input font-mono"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">CVV</label>
                  <input
                    type="text"
                    value={newCardForm.cvc}
                    onChange={e => setNewCardForm(p => ({ ...p, cvc: e.target.value.replace(/\D/g, '').slice(0, 4) }))}
                    placeholder="123"
                    maxLength={4}
                    className="input font-mono"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Nom du titulaire</label>
                <input
                  type="text"
                  value={newCardForm.holderName}
                  onChange={e => setNewCardForm(p => ({ ...p, holderName: e.target.value.toUpperCase() }))}
                  placeholder="JEAN DUPONT"
                  className="input text-uppercase"
                  required
                />
              </div>

              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={newCardForm.setDefault}
                  onChange={e => setNewCardForm(p => ({ ...p, setDefault: e.target.checked }))}
                  className="w-4 h-4 rounded border-gray-300 text-primary focus:ring-primary"
                />
                <span className="text-sm text-gray-700">Définir comme moyen de paiement par défaut</span>
              </label>

              <div className="flex gap-3 pt-4">
                <button type="button" onClick={() => setShowAddModal(false)} className="btn btn-outline flex-1">Annuler</button>
                <button type="submit" className="btn btn-primary flex-1">
                  <Check className="w-4 h-4 mr-2" /> Enregistrer la carte
                </button>
              </div>

              <p className="text-xs text-gray-500 text-center">
                Vos données sont sécurisées et chiffrées. Nous ne stockons pas votre CVV.
              </p>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}