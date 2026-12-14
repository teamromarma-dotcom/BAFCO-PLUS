import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export function Checkout() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [method, setMethod] = useState('mobile');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) setStep(step + 1);
    else navigate('/confirmation');
  };

  return (
    <div className="container-main py-8 sm:py-12">
      <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8">Passer la commande</h1>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Checkout Form */}
        <div className="lg:col-span-2">
          <form onSubmit={handleSubmit} className="space-y-6">
            {step === 1 && (
              <div className="card p-6">
                <h2 className="text-lg font-bold mb-4">1. Informations de livraison</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  <input type="text" placeholder="Prénom" className="input" required />
                  <input type="text" placeholder="Nom" className="input" required />
                  <input type="tel" placeholder="Téléphone (+229...)" className="input col-span-2" required />
                  <input type="text" placeholder="Adresse complète" className="input col-span-2" required />
                  <input type="text" placeholder="Ville" className="input" required />
                  <input type="text" placeholder="Quartier" className="input" required />
                </div>
                <button type="submit" className="btn btn-primary mt-6 w-full">Continuer vers le paiement</button>
              </div>
            )}

            {step === 2 && (
              <div className="card p-6">
                <h2 className="text-lg font-bold mb-4">2. Mode de paiement</h2>
                <div className="space-y-3">
                  <label className={`block p-4 border rounded-xl cursor-pointer ${method === 'mobile' ? 'border-primary bg-primary-light' : 'border-gray-200'}`}>
                    <input type="radio" name="payment" value="mobile" className="sr-only" checked={method === 'mobile'} onChange={() => setMethod('mobile')} />
                    <span className="font-semibold flex items-center gap-2">📱 Mobile Money (MTN/Moov)</span>
                  </label>
                  <label className={`block p-4 border rounded-xl cursor-pointer ${method === 'card' ? 'border-primary bg-primary-light' : 'border-gray-200'}`}>
                    <input type="radio" name="payment" value="card" className="sr-only" checked={method === 'card'} onChange={() => setMethod('card')} />
                    <span className="font-semibold flex items-center gap-2">💳 Carte Bancaire</span>
                  </label>
                  <label className={`block p-4 border rounded-xl cursor-pointer ${method === 'cash' ? 'border-primary bg-primary-light' : 'border-gray-200'}`}>
                    <input type="radio" name="payment" value="cash" className="sr-only" checked={method === 'cash'} onChange={() => setMethod('cash')} />
                    <span className="font-semibold flex items-center gap-2">💵 Paiement à la livraison</span>
                  </label>
                </div>
                <button type="submit" className="btn btn-primary mt-6 w-full">Valider le paiement</button>
              </div>
            )}
          </form>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="card p-6 sticky top-24">
            <h2 className="text-lg font-bold mb-4">Récapitulatif</h2>
            {/* Minimal summary items */}
            <div className="space-y-2 text-sm text-gray-600 mb-4 border-b pb-4">
              <div className="flex justify-between"><span>Produits</span><span>Total: 0 FCFA</span></div>
              <div className="flex justify-between"><span>Livraison</span><span>Gratuite</span></div>
            </div>
            <div className="flex justify-between font-bold text-lg text-primary"><span>Total</span><span>0 FCFA</span></div>
          </div>
        </div>
      </div>
    </div>
  );
}
