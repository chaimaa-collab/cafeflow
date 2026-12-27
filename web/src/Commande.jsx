import { useState } from "react";

const statuts=['En attente', 'En préparation', 'Prête'];

export default function Commande({ total, vider }) {
  const [type, setType] = useState("sur_place");
  const [table, setTable] = useState(1);
  const [commande, setCommande] =useState(null);
  const [etape, setetape] = useState(0);

  function confirmer() {
    const lieu = type === "sur_place" ? `table ${table}` : "à emporter";
    setCommande({lieu, total});
    setetape(0);
    vider();
  }

  return (
    <div>
        {total> 0 && (
            <>
            <h2>Commande</h2>
            <select value={type} onChange={(e) => setType(e.target.value)}>
                <option value="sur_place">Sur place</option>
                <option value="a_emporter">À emporter</option>
            </select>

            {type === "sur_place" && (
                <select value={table} onChange={(e) => setTable(Number(e.target.value))}>
                <option value={1}>Table 1</option>
                <option value={2}>Table 2</option>
                <option value={3}>Table 3</option>
                </select>
            )}

            <button onClick={confirmer}>Confirmer</button>
            </>
        )}

        {commande && (
            <>
            <h2>Suivi de commande</h2>
            <p>{commande.lieu} : {commande.total} DH</p>
            <p>Statut : <strong>{statuts[etape]}</strong></p>
            {etape < 2 && (
                <button onClick={() => setetape(etape + 1)}>Étape suivante</button>
            )}
            </>
        )}
      </div>
  );
}