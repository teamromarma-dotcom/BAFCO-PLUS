import { AnimatedBackground } from '../../components/ui/AnimatedBackground';
import { Logo } from '../../components/ui/Logo';

export function Home() {
  return (
    <div className="w-full relative">
      <AnimatedBackground />

      {/* SIMPLE HERO SECTION */}
      <section className="py-24 sm:py-32 flex items-center justify-center relative z-10">
        <div className="container-main text-center">
          <div className="flex justify-center mb-8">
            <Logo size="xl" showText={true} />
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 mb-6">
            Bienvenue sur BAFCO PLUS
          </h1>
          <p className="text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto mb-10">
            La marketplace panafricaine pour commerçants, artisans et entrepreneurs.
            Découvrez, vendez et achetez en toute confiance.
          </p>
          <div className="flex items-center justify-center gap-4">
            <a
              href="/recherche"
              className="px-8 py-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-base shadow-lg transition-all"
            >
              Explorer les offres
            </a>
            <a
              href="/devenir-vendeur"
              className="px-8 py-4 rounded-xl bg-white hover:bg-slate-50 text-slate-900 border border-slate-200 font-bold text-base shadow-sm transition-all"
            >
              Ouvrir ma boutique
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
export default Home;
