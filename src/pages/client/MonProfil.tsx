import { useState } from 'react';
import { User, Mail, Phone, MapPin, Shield, Camera, Save, Loader2, Eye, EyeOff, Plus, Check, Trash2 } from 'lucide-react';

export function MonProfil() {
  const [activeTab, setActiveTab] = useState<'info' | 'security' | 'addresses' | 'preferences'>('info');
  const [saving, setSaving] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);

  const [profile, setProfile] = useState({
    firstName: 'Jean',
    lastName: 'Dupont',
    email: 'jean.dupont@email.com',
    phone: '+229 97 12 34 56',
    birthDate: '1990-05-15',
    gender: 'male',
    newsletter: true,
    smsNotifications: false,
    language: 'fr',
    currency: 'XOF',
  });

  const [addresses, setAddresses] = useState([
    {
      id: 'addr-1',
      type: 'home',
      label: 'Domicile',
      firstName: 'Jean',
      lastName: 'Dupont',
      phone: '+229 97 12 34 56',
      address: 'Lot 456, Quartier Akpakpa',
      city: 'Cotonou',
      region: 'Littoral',
      country: 'Bénin',
      postalCode: '',
      isDefault: true,
    },
    {
      id: 'addr-2',
      type: 'work',
      label: 'Bureau',
      firstName: 'Jean',
      lastName: 'Dupont',
      phone: '+229 97 12 34 56',
      address: 'Immeuble Atlantis, 3ème étage',
      city: 'Cotonou',
      region: 'Littoral',
      country: 'Bénin',
      postalCode: '',
      isDefault: false,
    },
  ]);

  const [security, setSecurity] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
    twoFactorEnabled: false,
    loginAlerts: true,
  });

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => setAvatarPreview(event.target?.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleSaveProfile = async () => {
    setSaving(true);
    await new Promise(r => setTimeout(r, 1000));
    setSaving(false);
    alert('Profil mis à jour avec succès !');
  };

  const handleSaveSecurity = () => {
    if (!security.currentPassword) return alert('Mot de passe actuel requis');
    if (security.newPassword !== security.confirmPassword) return alert('Les mots de passe ne correspondent pas');
    if (security.newPassword.length < 8) return alert('Le mot de passe doit contenir au moins 8 caractères');
    alert('Mot de passe modifié !');
    setSecurity(p => ({ ...p, currentPassword: '', newPassword: '', confirmPassword: '' }));
  };

  const handleAddAddress = () => {
    const newAddr = {
      id: `addr-${Date.now()}`,
      type: 'other',
      label: 'Nouvelle adresse',
      firstName: '',
      lastName: '',
      phone: '',
      address: '',
      city: '',
      region: '',
      country: 'Bénin',
      postalCode: '',
      isDefault: addresses.length === 0,
    };
    setAddresses([...addresses, newAddr]);
  };

  const handleDeleteAddress = (id: string) => {
    if (confirm('Supprimer cette adresse ?')) {
      const addr = addresses.find(a => a.id === id);
      const wasDefault = addr?.isDefault;
      setAddresses(addresses.filter(a => a.id !== id));
      if (wasDefault && addresses.length > 1) {
        setAddresses(prev => prev.map((a, i) => ({ ...a, isDefault: i === 0 })));
      }
    }
  };

  const handleSetDefaultAddress = (id: string) => {
    setAddresses(addresses.map(a => ({ ...a, isDefault: a.id === id })));
  };

  return (
    <div className="container-main py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Mon profil</h1>

      {/* Tabs */}
      <div className="flex flex-wrap gap-1 mb-6 bg-gray-100 p-1 rounded-xl">
        {[
          { id: 'info', label: 'Informations', icon: User },
          { id: 'addresses', label: 'Adresses', icon: MapPin },
          { id: 'security', label: 'Sécurité', icon: Shield },
          { id: 'preferences', label: 'Préférences', icon: Shield },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as typeof activeTab)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeTab === tab.id ? 'bg-white text-primary shadow-sm' : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Profile Info Tab */}
      {activeTab === 'info' && (
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Avatar & Basic Info */}
          <div className="lg:col-span-1">
            <div className="card p-6 text-center space-y-4">
              <div className="relative">
                <div className="w-28 h-28 mx-auto rounded-full bg-primary-light flex items-center justify-center overflow-hidden ring-4 ring-primary-light">
                  {avatarPreview ? (
                    <img src={avatarPreview} alt="Avatar" className="w-full h-full object-cover" />
                  ) : (
                    <User className="w-14 h-14 text-primary" />
                  )}
                </div>
                <label className="absolute bottom-0 right-0 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center cursor-pointer hover:bg-primary/90 transition-colors">
                  <Camera className="w-4 h-4" />
                  <input type="file" accept="image/*" onChange={handleAvatarChange} className="sr-only" />
                </label>
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900">{profile.firstName} {profile.lastName}</h2>
                <p className="text-gray-500 text-sm">{profile.email}</p>
              </div>
              <div className="flex items-center justify-center gap-2 text-sm text-gray-500">
                <Shield className="w-4 h-4 text-green-500" />
                <span>Compte vérifié</span>
              </div>
              <button className="btn btn-outline" onClick={() => setActiveTab('addresses')}>
                <MapPin className="w-4 h-4 mr-2" /> Gérer mes adresses
              </button>
            </div>

            {/* Account Status */}
            <div className="card p-5 mt-4">
              <h3 className="font-semibold text-gray-900 mb-4">Statut du compte</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary-light flex items-center justify-center">
                      <Mail className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">Email vérifié</p>
                      <p className="text-sm text-gray-500">{profile.email}</p>
                    </div>
                  </div>
                  <span className="badge badge-success">Vérifié</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary-light flex items-center justify-center">
                      <Phone className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">Téléphone vérifié</p>
                      <p className="text-sm text-gray-500">{profile.phone}</p>
                    </div>
                  </div>
                  <span className="badge badge-success">Vérifié</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-warning/20 flex items-center justify-center">
                      <Shield className="w-5 h-5 text-warning" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">Authentification à 2 facteurs</p>
                      <p className="text-sm text-gray-500">Protection supplémentaire désactivée</p>
                    </div>
                  </div>
                  <button className="btn btn-outline btn-sm">Activer</button>
                </div>
              </div>
            </div>
          </div>

          {/* Form Fields */}
          <div className="lg:col-span-2 space-y-6">
            <div className="card p-6">
              <h3 className="font-semibold text-gray-900 mb-5">Informations personnelles</h3>
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Prénom *</label>
                  <input
                    type="text"
                    value={profile.firstName}
                    onChange={e => setProfile(p => ({ ...p, firstName: e.target.value }))}
                    className="input"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Nom *</label>
                  <input
                    type="text"
                    value={profile.lastName}
                    onChange={e => setProfile(p => ({ ...p, lastName: e.target.value }))}
                    className="input"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
                  <input
                    type="email"
                    value={profile.email}
                    onChange={e => setProfile(p => ({ ...p, email: e.target.value }))}
                    className="input"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Téléphone *</label>
                  <input
                    type="tel"
                    value={profile.phone}
                    onChange={e => setProfile(p => ({ ...p, phone: e.target.value }))}
                    className="input"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Date de naissance</label>
                  <input
                    type="date"
                    value={profile.birthDate}
                    onChange={e => setProfile(p => ({ ...p, birthDate: e.target.value }))}
                    className="input"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Genre</label>
                  <select
                    value={profile.gender}
                    onChange={e => setProfile(p => ({ ...p, gender: e.target.value }))}
                    className="input"
                  >
                    <option value="male">Homme</option>
                    <option value="female">Femme</option>
                    <option value="other">Autre</option>
                    <option value="prefer_not_say">Préfère ne pas dire</option>
                  </select>
                </div>
              </div>
              <div className="flex justify-end mt-6">
                <button onClick={handleSaveProfile} disabled={saving} className="btn btn-primary">
                  {saving ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Save className="w-4 h-4 mr-2" />}
                  Enregistrer les modifications
                </button>
              </div>
            </div>

            {/* Communication Preferences */}
            <div className="card p-6">
              <h3 className="font-semibold text-gray-900 mb-5">Préférences de communication</h3>
              <div className="space-y-4">
                <label className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                  <div className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-gray-400" />
                    <div>
                      <p className="font-medium text-gray-900">Newsletter BAFCO PLUS</p>
                      <p className="text-sm text-gray-500">Recevez nos offres, nouveautés et conseils shopping</p>
                    </div>
                  </div>
                  <input
                    type="checkbox"
                    checked={profile.newsletter}
                    onChange={e => setProfile(p => ({ ...p, newsletter: e.target.checked }))}
                    className="w-5 h-5 rounded border-gray-300 text-primary focus:ring-primary"
                  />
                </label>
                <label className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                  <div className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-gray-400" />
                    <div>
                      <p className="font-medium text-gray-900">Notifications SMS</p>
                      <p className="text-sm text-gray-500">Alertes de commande, livraison et promotions par SMS</p>
                    </div>
                  </div>
                  <input
                    type="checkbox"
                    checked={profile.smsNotifications}
                    onChange={e => setProfile(p => ({ ...p, smsNotifications: e.target.checked }))}
                    className="w-5 h-5 rounded border-gray-300 text-primary focus:ring-primary"
                  />
                </label>
              </div>
            </div>

            {/* Regional Preferences */}
            <div className="card p-6">
              <h3 className="font-semibold text-gray-900 mb-5">Préférences régionales</h3>
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Langue</label>
                  <select
                    value={profile.language}
                    onChange={e => setProfile(p => ({ ...p, language: e.target.value }))}
                    className="input"
                  >
                    <option value="fr">Français</option>
                    <option value="en">English</option>
                    <option value="fon">Fon</option>
                    <option value="yor">Yoruba</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Devise</label>
                  <select
                    value={profile.currency}
                    onChange={e => setProfile(p => ({ ...p, currency: e.target.value }))}
                    className="input"
                  >
                    <option value="XOF">FCFA (XOF)</option>
                    <option value="EUR">Euro (EUR)</option>
                    <option value="USD">Dollar US (USD)</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Addresses Tab */}
      {activeTab === 'addresses' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-gray-900">Mes adresses de livraison</h2>
            <button onClick={handleAddAddress} className="btn btn-primary">
              <Plus className="w-4 h-4 mr-2" /> Ajouter une adresse
            </button>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {addresses.map(addr => (
              <div key={addr.id} className={`card p-5 ${addr.isDefault ? 'ring-2 ring-primary' : ''}`}>
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <span className={`badge ${addr.type === 'home' ? 'badge-primary' : addr.type === 'work' ? 'badge-gray' : 'badge-info'}`}>
                      {addr.type === 'home' && '🏠 Domicile'}
                      {addr.type === 'work' && '🏢 Bureau'}
                      {addr.type === 'other' && '📍 Autre'}
                    </span>
                    {addr.isDefault && <span className="badge badge-success text-xs">Par défaut</span>}
                  </div>
                  <div className="flex gap-1">
                    <button onClick={() => handleSetDefaultAddress(addr.id)} disabled={addr.isDefault} className="p-2 hover:bg-gray-100 rounded-lg text-gray-500 transition-colors disabled:opacity-50" title="Définir par défaut">
                      <Check className="w-4 h-4" />
                    </button>
                    <button onClick={() => handleDeleteAddress(addr.id)} className="p-2 hover:bg-red-50 text-red-500 rounded-lg transition-colors" title="Supprimer">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <p className="font-medium text-gray-900">{addr.firstName} {addr.lastName}</p>
                <p className="text-sm text-gray-500">{addr.phone}</p>
                <p className="text-gray-600 mt-2">{addr.address}</p>
                <p className="text-gray-600 text-sm">{addr.city}, {addr.region} {addr.postalCode && `• ${addr.postalCode}`}</p>
                <p className="text-gray-600 text-sm">{addr.country}</p>
              </div>
            ))}
          </div>

          {addresses.length === 0 && (
            <div className="card p-12 text-center">
              <MapPin className="w-16 h-16 mx-auto text-gray-300 mb-4" />
              <h2 className="text-xl font-semibold text-gray-900 mb-2">Aucune adresse enregistrée</h2>
              <p className="text-gray-500 mb-4">Ajoutez une adresse pour accélérer vos prochaines commandes.</p>
              <button onClick={handleAddAddress} className="btn btn-primary">
                <Plus className="w-4 h-4 mr-2" /> Ajouter ma première adresse
              </button>
            </div>
          )}
        </div>
      )}

      {/* Security Tab */}
      {activeTab === 'security' && (
        <div className="max-w-2xl space-y-6">
          {/* Password Change */}
          <div className="card p-6">
            <h3 className="font-semibold text-gray-900 mb-5 flex items-center gap-2">
              <Shield className="w-5 h-5 text-primary" />
              Changer le mot de passe
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Mot de passe actuel</label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={security.currentPassword}
                    onChange={e => setSecurity(p => ({ ...p, currentPassword: e.target.value }))}
                    className="input pr-10"
                    placeholder="••••••••"
                  />
                  <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nouveau mot de passe</label>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={security.newPassword}
                  onChange={e => setSecurity(p => ({ ...p, newPassword: e.target.value }))}
                  className="input"
                  placeholder="Minimum 8 caractères"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Confirmer le nouveau mot de passe</label>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={security.confirmPassword}
                  onChange={e => setSecurity(p => ({ ...p, confirmPassword: e.target.value }))}
                  className="input"
                  placeholder="••••••••"
                />
              </div>
              <div className="text-sm text-gray-500 space-y-1">
                <p>• Au moins 8 caractères</p>
                <p>• Une majuscule, une minuscule, un chiffre</p>
                <p>• Un caractère spécial recommandé</p>
              </div>
              <button onClick={handleSaveSecurity} className="btn btn-primary">Enregistrer le nouveau mot de passe</button>
            </div>
          </div>

          {/* Two-Factor Auth */}
          <div className="card p-6">
            <h3 className="font-semibold text-gray-900 mb-5 flex items-center gap-2">
              <Shield className="w-5 h-5 text-primary" />
              Authentification à deux facteurs (2FA)
            </h3>
            <div className="space-y-4">
              <p className="text-gray-600">Ajoutez une couche de sécurité supplémentaire à votre compte.</p>
              <label className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                <div>
                  <p className="font-medium text-gray-900">Authentification par application (TOTP)</p>
                  <p className="text-sm text-gray-500">Utilisez Google Authenticator, Authy ou Microsoft Authenticator</p>
                </div>
                <input
                  type="checkbox"
                  checked={security.twoFactorEnabled}
                  onChange={e => setSecurity(p => ({ ...p, twoFactorEnabled: e.target.checked }))}
                  className="w-5 h-5 rounded border-gray-300 text-primary focus:ring-primary"
                />
              </label>
              {!security.twoFactorEnabled && (
                <button className="btn btn-outline">Configurer la 2FA</button>
              )}
              {security.twoFactorEnabled && (
                <div className="flex gap-2">
                  <button className="btn btn-outline">Voir codes de secours</button>
                  <button className="btn btn-outline text-red-600 border-red-200 hover:bg-red-50">Désactiver</button>
                </div>
              )}
            </div>
          </div>

          {/* Login Alerts */}
          <div className="card p-6">
            <h3 className="font-semibold text-gray-900 mb-5 flex items-center gap-2">
              <Shield className="w-5 h-5 text-primary" />
              Alertes de connexion
            </h3>
            <label className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
              <div>
                <p className="font-medium text-gray-900">M'alerter par email pour les nouvelles connexions</p>
                <p className="text-sm text-gray-500">Recevez une notification quand un nouvel appareil se connecte</p>
              </div>
              <input
                type="checkbox"
                checked={security.loginAlerts}
                onChange={e => setSecurity(p => ({ ...p, loginAlerts: e.target.checked }))}
                className="w-5 h-5 rounded border-gray-300 text-primary focus:ring-primary"
              />
            </label>
          </div>

          {/* Active Sessions */}
          <div className="card p-6">
            <h3 className="font-semibold text-gray-900 mb-5 flex items-center gap-2">
              <Shield className="w-5 h-5 text-primary" />
              Sessions actives
            </h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary-light flex items-center justify-center">
                    <Shield className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Cet appareil</p>
                    <p className="text-sm text-gray-500">Chrome sur Windows • Cotonou, Bénin • Actif maintenant</p>
                  </div>
                </div>
                <span className="badge badge-success">Actuel</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gray-200 flex items-center justify-center">
                    <Shield className="w-5 h-5 text-gray-400" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">iPhone de Jean</p>
                    <p className="text-sm text-gray-500">Safari sur iOS • Cotonou, Bénin • Il y a 2 jours</p>
                  </div>
                </div>
                <button className="btn btn-outline btn-sm text-red-600 border-red-200 hover:bg-red-50">Révoquer</button>
              </div>
              <button className="btn btn-outline w-full">Révoquer toutes les autres sessions</button>
            </div>
          </div>
        </div>
      )}

      {/* Preferences Tab */}
      {activeTab === 'preferences' && (
        <div className="max-w-2xl space-y-6">
          <div className="card p-6">
            <h3 className="font-semibold text-gray-900 mb-5">Préférences d'affichage</h3>
            <div className="space-y-4">
              <label className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                <div>
                  <p className="font-medium text-gray-900">Mode sombre</p>
                  <p className="text-sm text-gray-500">Utiliser le thème sombre (suivi du système par défaut)</p>
                </div>
                <input type="checkbox" className="w-5 h-5 rounded border-gray-300 text-primary focus:ring-primary" />
              </label>
              <label className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                <div>
                  <p className="font-medium text-gray-900">Animations réduites</p>
                  <p className="text-sm text-gray-500">Désactiver les animations pour une navigation plus rapide</p>
                </div>
                <input type="checkbox" className="w-5 h-5 rounded border-gray-300 text-primary focus:ring-primary" />
              </label>
            </div>
          </div>

          <div className="card p-6">
            <h3 className="font-semibold text-gray-900 mb-5">Confidentialité</h3>
            <div className="space-y-4">
              <label className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                <div>
                  <p className="font-medium text-gray-900">Profil public</p>
                  <p className="text-sm text-gray-500">Permettre aux autres utilisateurs de voir votre profil et vos avis</p>
                </div>
                <input type="checkbox" defaultChecked className="w-5 h-5 rounded border-gray-300 text-primary focus:ring-primary" />
              </label>
              <label className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                <div>
                  <p className="font-medium text-gray-900">Historique de navigation</p>
                  <p className="text-sm text-gray-500">Enregistrer votre historique pour de meilleures recommandations</p>
                </div>
                <input type="checkbox" defaultChecked className="w-5 h-5 rounded border-gray-300 text-primary focus:ring-primary" />
              </label>
            </div>
          </div>

          <div className="card p-6 border-danger">
            <h3 className="font-semibold text-gray-900 mb-5 text-danger">Zone de danger</h3>
            <div className="space-y-4">
              <p className="text-gray-600">Ces actions sont irréversibles.</p>
              <div className="flex gap-3">
                <button className="btn btn-outline text-red-600 border-red-200 hover:bg-red-50 flex-1">
                  Télécharger mes données
                </button>
                <button className="btn btn-outline text-red-600 border-red-200 hover:bg-red-50 flex-1">
                  Supprimer mon compte
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}