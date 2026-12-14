import { BrowserRouter, Routes, Route, Outlet } from 'react-router-dom';
import { MainLayout } from './components/layout/MainLayout';
import { Home } from './pages/public/Home';
import { Login } from './pages/auth/Login';
import { Register } from './pages/auth/Register';
import { MotDePasseOublie } from './pages/auth/MotDePasseOublie';
import { TableauDeBordClient } from './pages/client/TableauDeBordClient';
import { TableauDeBordVendeur } from './pages/seller/TableauDeBordVendeur';
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { ProtectedRoute } from './components/auth/ProtectedRoute';

function Decouvrir() {
  return (
    <div className="container-main py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Découvrir</h1>
      <p className="text-gray-600">Page Découvrir - À implémenter</p>
    </div>
  );
}

import { Recherche } from './pages/public/Recherche';

function Categories() {
  return (
    <div className="container-main py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Catégories</h1>
      <p className="text-gray-600">Page Catégories - À implémenter</p>
    </div>
  );
}

function Boutiques() {
  return (
    <div className="container-main py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Boutiques</h1>
      <p className="text-gray-600">Page Boutiques - À implémenter</p>
    </div>
  );
}

import { Cart } from './pages/public/Cart';
import { Checkout } from './pages/public/Checkout';
import { Offre } from './pages/public/Offre';
import { SellerProductForm } from './pages/seller/SellerProductForm';

function ProfilPublic() {
  return (
    <div className="container-main py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Profil public</h1>
      <p className="text-gray-600">Page Profil public - À implémenter</p>
    </div>
  );
}

function APropos() {
  return (
    <div className="container-main py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">À propos</h1>
      <p className="text-gray-600">Page À propos - À implémenter</p>
    </div>
  );
}

function Aide() {
  return (
    <div className="container-main py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Aide & Support</h1>
      <p className="text-gray-600">Page Aide - À implémenter</p>
    </div>
  );
}

function VerificationEmail() {
  return (
    <div className="container-main py-12 flex justify-center">
      <div className="w-full max-w-md">
        <h1 className="text-3xl font-bold text-gray-900 mb-6 text-center">Vérification d'email</h1>
        <p className="text-gray-600 text-center">Page Vérification - À implémenter</p>
      </div>
    </div>
  );
}

// Client pages placeholders
function MesCommandes() { return <div className="container-main py-12"><h1 className="text-3xl font-bold">Mes commandes</h1></div>; }
function MesFavoris() { return <div className="container-main py-12"><h1 className="text-3xl font-bold">Mes favoris</h1></div>; }
function MesAvis() { return <div className="container-main py-12"><h1 className="text-3xl font-bold">Mes avis</h1></div>; }
function MesPaiements() { return <div className="container-main py-12"><h1 className="text-3xl font-bold">Mes paiements</h1></div>; }
function MonProfil() { return <div className="container-main py-12"><h1 className="text-3xl font-bold">Mon profil</h1></div>; }
function Notifications() { return <div className="container-main py-12"><h1 className="text-3xl font-bold">Notifications</h1></div>; }
function ParametresClient() { return <div className="container-main py-12"><h1 className="text-3xl font-bold">Paramètres</h1></div>; }

// Seller pages placeholders
function GestionBoutique() { return <div className="container-main py-12"><h1 className="text-3xl font-bold">Gestion boutique</h1></div>; }
function Produits() { return <div className="container-main py-12"><h1 className="text-3xl font-bold">Mes produits</h1></div>; }
function CommandesVendeur() { return <div className="container-main py-12"><h1 className="text-3xl font-bold">Commandes</h1></div>; }
function StatistiquesVendeur() { return <div className="container-main py-12"><h1 className="text-3xl font-bold">Statistiques</h1></div>; }
function ParametresVendeur() { return <div className="container-main py-12"><h1 className="text-3xl font-bold">Paramètres</h1></div>; }

// Admin pages placeholders
function AdminUtilisateurs() { return <div className="container-main py-12"><h1 className="text-3xl font-bold">Utilisateurs</h1></div>; }
function AdminBoutiques() { return <div className="container-main py-12"><h1 className="text-3xl font-bold">Boutiques</h1></div>; }
function AdminCommandes() { return <div className="container-main py-12"><h1 className="text-3xl font-bold">Commandes</h1></div>; }
function AdminLitiges() { return <div className="container-main py-12"><h1 className="text-3xl font-bold">Litiges</h1></div>; }
function AdminPaiements() { return <div className="container-main py-12"><h1 className="text-3xl font-bold">Paiements</h1></div>; }
function AdminStats() { return <div className="container-main py-12"><h1 className="text-3xl font-bold">Statistiques</h1></div>; }
function AdminParametres() { return <div className="container-main py-12"><h1 className="text-3xl font-bold">Paramètres</h1></div>; }

// Layouts
function AuthLayout() {
  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1" id="main-content">
        <Outlet />
      </main>
    </div>
  );
}

function ClientLayout() {
  return (
    <ProtectedRoute allowedRoles={['client', 'admin']}>
      <MainLayout />
    </ProtectedRoute>
  );
}

function SellerLayout() {
  return (
    <ProtectedRoute allowedRoles={['seller', 'admin']}>
      <MainLayout />
    </ProtectedRoute>
  );
}

function AdminLayout() {
  return (
    <ProtectedRoute allowedRoles={['admin']}>
      <MainLayout />
    </ProtectedRoute>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Auth routes with minimal layout */}
        <Route element={<AuthLayout />}>
          <Route path="/connexion" element={<Login />} />
          <Route path="/inscription" element={<Register />} />
          <Route path="/mot-de-passe-oublie" element={<MotDePasseOublie />} />
          <Route path="/verification-email" element={<VerificationEmail />} />
        </Route>

        {/* Admin protected routes */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="utilisateurs" element={<AdminUtilisateurs />} />
          <Route path="boutiques" element={<AdminBoutiques />} />
          <Route path="commandes" element={<AdminCommandes />} />
          <Route path="litiges" element={<AdminLitiges />} />
          <Route path="paiements" element={<AdminPaiements />} />
          <Route path="statistiques" element={<AdminStats />} />
          <Route path="parametres" element={<AdminParametres />} />
        </Route>

        {/* Seller protected routes */}
        <Route path="/vendeur" element={<SellerLayout />}>
          <Route path="tableau-de-bord" element={<TableauDeBordVendeur />} />
          <Route path="boutique" element={<GestionBoutique />} />
          <Route path="produits" element={<Produits />} />
          <Route path="produits/nouveau" element={<SellerProductForm />} />
          <Route path="produits/:id/modifier" element={<SellerProductForm />} />
          <Route path="commandes" element={<CommandesVendeur />} />
          <Route path="statistiques" element={<StatistiquesVendeur />} />
          <Route path="parametres" element={<ParametresVendeur />} />
        </Route>

        {/* Client protected routes */}
        <Route element={<ClientLayout />}>
          <Route path="/tableau-de-bord" element={<TableauDeBordClient />} />
          <Route path="/mes-commandes" element={<MesCommandes />} />
          <Route path="/favoris" element={<MesFavoris />} />
          <Route path="/mes-avis" element={<MesAvis />} />
          <Route path="/mes-paiements" element={<MesPaiements />} />
          <Route path="/mon-profil" element={<MonProfil />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/parametres" element={<ParametresClient />} />
        </Route>

        {/* Public routes with MainLayout - must come last to avoid catching other routes */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/decouvrir" element={<Decouvrir />} />
          <Route path="/recherche" element={<Recherche />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="/boutiques" element={<Boutiques />} />
          <Route path="/offre/:id" element={<Offre />} />
          <Route path="/panier" element={<Cart />} />
          <Route path="/caisse" element={<Checkout />} />
          <Route path="/profil/:id" element={<ProfilPublic />} />
          <Route path="/a-propos" element={<APropos />} />
          <Route path="/aide" element={<Aide />} />
        </Route>

        {/* 404 catch-all */}
        <Route path="*" element={<div className="container-main py-12 text-center"><h1 className="text-3xl font-bold">404 - Page non trouvée</h1></div>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;