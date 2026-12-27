import { useState } from "react";

export default function Commande({ total, vider }) {
  const [type, setType] = useState("sur_place");
  const [table, setTable] = useState(1);
  const [message, setMessage] = useState("");

  function confirmer() {
    const lieu = type === "sur_place" ? `table ${table}` : "à emporter";
    setMessage(`Commande confirmée (${lieu}) : ${total} DH. En attente.`);
    vider();
  }

  if (total === 0) return <p>{message}</p>;

  return (
    <div>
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
    </div>
  );
}