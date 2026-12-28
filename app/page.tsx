export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-950 text-white flex flex-col items-center justify-center px-6 text-center">
      <h1 className="text-5xl font-bold">Virlex</h1>
      <p className="mt-4 text-xl text-zinc-400 max-w-xl">
        Gérez vos clients, vos ventes et vos dépenses en un seul endroit, simplement.
      </p>
      <div className="mt-8 flex gap-4">
        <a href="/dashboard" className="bg-white text-black px-6 py-3 rounded-full font-semibold">
          Commencer gratuitement
        </a>
        <a href="/dashboard" className="border border-zinc-700 px-6 py-3 rounded-full font-semibold">
          Se connecter
        </a>
      </div>
      <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl w-full">
        <div className="border border-zinc-800 rounded-2xl p-6 text-left">
          <h2 className="font-bold text-lg">Clients</h2>
          <p className="text-zinc-400 mt-2">Gardez tous vos clients et leur historique au même endroit.</p>
        </div>
        <div className="border border-zinc-800 rounded-2xl p-6 text-left">
          <h2 className="font-bold text-lg">Ventes</h2>
          <p className="text-zinc-400 mt-2">Enregistrez vos ventes et suivez votre chiffre d'affaires.</p>
        </div>
        <div className="border border-zinc-800 rounded-2xl p-6 text-left">
          <h2 className="font-bold text-lg">Dépenses</h2>
          <p className="text-zinc-400 mt-2">Suivez vos dépenses et sachez exactement où va votre argent.</p>
        </div>
      </div>
    </main>
  );
}