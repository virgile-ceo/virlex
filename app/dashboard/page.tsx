"use client";

import { useState, useEffect } from "react";

export default function Dashboard() {
  const [connecte, setConnecte] = useState(false);
  const [motDePasse, setMotDePasse] = useState("");
  const [erreur, setErreur] = useState("");

  const [clients, setClients] = useState<{ nom: string; telephone: string }[]>([]);
  const [nom, setNom] = useState("");
  const [telephone, setTelephone] = useState("");
  const [recherche, setRecherche] = useState("");

  const [ventes, setVentes] = useState<{ produit: string; montant: number }[]>([]);
  const [produit, setProduit] = useState("");
  const [montant, setMontant] = useState("");

  const [depenses, setDepenses] = useState<{ motif: string; montant: number }[]>([]);
  const [motif, setMotif] = useState("");
  const [montantDepense, setMontantDepense] = useState("");

  const [charge, setCharge] = useState(false);

  useEffect(() => {
    const clientsSauves = localStorage.getItem("virlex-clients");
    const ventesSauvees = localStorage.getItem("virlex-ventes");
    const depensesSauvees = localStorage.getItem("virlex-depenses");
    if (clientsSauves) setClients(JSON.parse(clientsSauves));
    if (ventesSauvees) setVentes(JSON.parse(ventesSauvees));
    if (depensesSauvees) setDepenses(JSON.parse(depensesSauvees));
    setCharge(true);
  }, []);

  useEffect(() => {
    if (!charge) return;
    localStorage.setItem("virlex-clients", JSON.stringify(clients));
    localStorage.setItem("virlex-ventes", JSON.stringify(ventes));
    localStorage.setItem("virlex-depenses", JSON.stringify(depenses));
  }, [clients, ventes, depenses, charge]);

  function seConnecter() {
    if (motDePasse === "virlex123") {
      setConnecte(true);
      setErreur("");
    } else {
      setErreur("Mot de passe incorrect");
    }
  }

  function ajouterClient() {
    if (nom === "") return;
    setClients([...clients, { nom, telephone }]);
    setNom("");
    setTelephone("");
  }

  function ajouterVente() {
    if (produit === "" || montant === "") return;
    setVentes([...ventes, { produit, montant: Number(montant) }]);
    setProduit("");
    setMontant("");
  }

  function ajouterDepense() {
    if (motif === "" || montantDepense === "") return;
    setDepenses([...depenses, { motif, montant: Number(montantDepense) }]);
    setMotif("");
    setMontantDepense("");
  }

  const totalVentes = ventes.reduce((total, vente) => total + vente.montant, 0);
  const totalDepenses = depenses.reduce((total, depense) => total + depense.montant, 0);
  const benefice = totalVentes - totalDepenses;
  const clientsFiltres = clients.filter((client) =>
    client.nom.toLowerCase().includes(recherche.toLowerCase())
  );

  if (!connecte) {
    return (
      <main className="min-h-screen bg-zinc-950 text-white flex flex-col items-center justify-center p-8">
        <h1 className="text-4xl font-bold">Virlex</h1>
        <p className="text-zinc-400 mt-2">Entre ton mot de passe</p>
        <input
          value={motDePasse}
          onChange={(e) => setMotDePasse(e.target.value)}
          placeholder="Mot de passe"
          type="password"
          className="bg-zinc-900 rounded-lg px-4 py-3 w-full max-w-sm mt-8"
        />
        {erreur !== "" && <p className="text-red-400 mt-3">{erreur}</p>}
        <button onClick={seConnecter} className="bg-white text-black font-semibold rounded-lg px-6 py-3 w-full max-w-sm mt-4">
          Se connecter
        </button>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-zinc-950 text-white p-8">
      <h1 className="text-3xl font-bold">Tableau de bord</h1>
      <p className="text-zinc-400 mt-2">Bienvenue sur Virlex</p>

      <div className="grid grid-cols-4 gap-4 mt-8">
        <div className="bg-zinc-900 rounded-xl p-6">
          <p className="text-zinc-400">Clients</p>
          <p className="text-3xl font-bold mt-2">{clients.length}</p>
        </div>
        <div className="bg-zinc-900 rounded-xl p-6">
          <p className="text-zinc-400">Ventes du jour</p>
          <p className="text-3xl font-bold mt-2">{totalVentes} $</p>
        </div>
        <div className="bg-zinc-900 rounded-xl p-6">
          <p className="text-zinc-400">Dépenses</p>
          <p className="text-3xl font-bold mt-2">{totalDepenses} $</p>
        </div>
        <div className="bg-zinc-900 rounded-xl p-6">
          <p className="text-zinc-400">Bénéfice</p>
          <p className="text-3xl font-bold mt-2">{benefice} $</p>
        </div>
      </div>

      <h2 className="text-xl font-bold mt-10">Ajouter un client</h2>
      <div className="flex gap-3 mt-4">
        <input value={nom} onChange={(e) => setNom(e.target.value)} placeholder="Nom du client" className="bg-zinc-900 rounded-lg px-4 py-3 flex-1" />
        <input value={telephone} onChange={(e) => setTelephone(e.target.value)} placeholder="Téléphone" className="bg-zinc-900 rounded-lg px-4 py-3 flex-1" />
        <button onClick={ajouterClient} className="bg-white text-black font-semibold rounded-lg px-6 py-3">Ajouter</button>
      </div>

      <h2 className="text-xl font-bold mt-10">Mes clients</h2>
      <input value={recherche} onChange={(e) => setRecherche(e.target.value)} placeholder="Rechercher un client" className="bg-zinc-900 rounded-lg px-4 py-3 w-full mt-4" />
      <div className="mt-4 space-y-3">
        {clientsFiltres.map((client, index) => (
          <div key={index} className="bg-zinc-900 rounded-lg px-4 py-3 flex justify-between items-center">
            <span>{client.nom}</span>
            <span className="text-zinc-400">{client.telephone}</span>
            <button onClick={() => setClients(clients.filter((c) => c !== client))} className="text-red-400 font-semibold">Supprimer</button>
          </div>
        ))}
      </div>

      <h2 className="text-xl font-bold mt-10">Ajouter une vente</h2>
      <div className="flex gap-3 mt-4">
        <input value={produit} onChange={(e) => setProduit(e.target.value)} placeholder="Produit vendu" className="bg-zinc-900 rounded-lg px-4 py-3 flex-1" />
        <input value={montant} onChange={(e) => setMontant(e.target.value)} placeholder="Montant en $" type="number" className="bg-zinc-900 rounded-lg px-4 py-3 flex-1" />
        <button onClick={ajouterVente} className="bg-white text-black font-semibold rounded-lg px-6 py-3">Ajouter</button>
      </div>

      <h2 className="text-xl font-bold mt-10">Mes ventes</h2>
      <div className="mt-4 space-y-3">
        {ventes.map((vente, index) => (
          <div key={index} className="bg-zinc-900 rounded-lg px-4 py-3 flex justify-between items-center">
            <span>{vente.produit}</span>
            <span className="text-zinc-400">{vente.montant} $</span>
            <button onClick={() => setVentes(ventes.filter((v, i) => i !== index))} className="text-red-400 font-semibold">Supprimer</button>
          </div>
        ))}
      </div>

      <h2 className="text-xl font-bold mt-10">Ajouter une dépense</h2>
      <div className="flex gap-3 mt-4">
        <input value={motif} onChange={(e) => setMotif(e.target.value)} placeholder="Motif de la dépense" className="bg-zinc-900 rounded-lg px-4 py-3 flex-1" />
        <input value={montantDepense} onChange={(e) => setMontantDepense(e.target.value)} placeholder="Montant en $" type="number" className="bg-zinc-900 rounded-lg px-4 py-3 flex-1" />
        <button onClick={ajouterDepense} className="bg-white text-black font-semibold rounded-lg px-6 py-3">Ajouter</button>
      </div>

      <h2 className="text-xl font-bold mt-10">Mes dépenses</h2>
      <div className="mt-4 space-y-3">
        {depenses.map((depense, index) => (
          <div key={index} className="bg-zinc-900 rounded-lg px-4 py-3 flex justify-between items-center">
            <span>{depense.motif}</span>
            <span className="text-zinc-400">{depense.montant} $</span>
            <button onClick={() => setDepenses(depenses.filter((d, i) => i !== index))} className="text-red-400 font-semibold">Supprimer</button>
          </div>
        ))}
      </div>
    </main>
  );
}