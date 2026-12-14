import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Logo } from '../../components/ui/Logo';
import { AnimatedBackground } from '../../components/ui/AnimatedBackground';

export function MotDePasseOublie() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // Simulation d'envoi d'email (gratuit, local)
    setSent(true);
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center px-4 py-12 overflow-hidden">
      <AnimatedBackground />
      <div className="relative z-10 w-full max-w-md">
        <div className="text-center mb-8">
          <Link to="/" className="inline-block mb-6">
            <Logo className="h-16 w-auto mx-auto" />
          </Link>
          <h1 className="text-3xl font-bold text-gray-900">Mot de passe oublié</h1>
          <p className="text-gray-600 mt-2">Nous vous enverrons un lien de réinitialisation</p>
        </div>

        <div className="card p-6 sm:p-8">
          {sent ? (
            <div className="text-center">
              <div className="text-4xl mb-4">📧</div>
              <h2 className="text-lg font-semibold text-gray-900 mb-2">Email envoyé !</h2>
              <p className="text-gray-600 text-sm mb-6">
                Si un compte existe avec <strong>{email}</strong>, vous recevrez un lien pour réinitialiser votre mot de passe.
              </p>
              <Link to="/connexion" className="btn btn-primary btn-md w-full">
                Retour à la connexion
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="email" className="label">Adresse email</label>
                <input
                  id="email"
                  type="email"
                  className="input"
                  placeholder="vous@exemple.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  autoComplete="email"
                />
              </div>
              <button type="submit" className="btn btn-primary btn-md w-full">
                Envoyer le lien
              </button>
            </form>
          )}
        </div>

        <p className="text-center text-gray-600 mt-6">
          <Link to="/connexion" className="text-primary font-medium hover:underline">
            ← Retour à la connexion
          </Link>
        </p>
      </div>
    </div>
  );
}