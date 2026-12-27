import { useState } from "react";
import { categories, produits } from "./data/menu";
import Commande from './Commande.jsx'

export default function App() {
  const [choix, setChoix] = useState(0);
  const [panier, setPanier] = useState({}); // { idProduit: quantité }

  const liste = choix === 0
    ? produits
    : produits.filter((p) => p.categorie_id === choix);

  function changer(id, delta) {
    setPanier((ancien) => {
      const nouveau = { ...ancien, [id]: (ancien[id] || 0) + delta };
      if (nouveau[id] <= 0) delete nouveau[id];
      return nouveau;
    });
  }

  const lignes = produits.filter((p) => panier[p.id]);
  const total = lignes.reduce((s, p) => s + p.prix * panier[p.id], 0);

  return (
    <main>
      <h1>CaféFlow</h1>

      <button onClick={() => setChoix(0)}>Tous</button>
      {categories.map((c) => (
        <button key={c.id} onClick={() => setChoix(c.id)}>{c.nom}</button>
      ))}

      <ul>
        {liste.map((p) => (
          <li key={p.id}>
            {p.nom} : {p.prix} DH{" "}
            <button onClick={() => changer(p.id, 1)}>Ajouter</button>
          </li>
        ))}
      </ul>

      <h2>Panier</h2>
      {lignes.length === 0 && <p>Votre panier est vide.</p>}
      <ul>
        {lignes.map((p) => (
          <li key={p.id}>
            {p.nom} x {panier[p.id]}{" "}
            <button onClick={() => changer(p.id, -1)}>-</button>
            <button onClick={() => changer(p.id, 1)}>+</button>
          </li>
        ))}
      </ul>
      <strong>Total : {total} DH</strong>
      <Commande total={total} vider={() => setPanier({})}/>
    </main>
  );
}