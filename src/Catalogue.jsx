import React, { useEffect, useState } from "react";
import CarteMateriel from "./components/CarteMateriel";

const source = "/materiels.json";

export default function Catalogue() {
  const [Catalogues, setCatalogues] = useState([]);
  const [loading, setLoading] = useState(false);
  const [err, setError] = useState(false);
  // À compléter : chargement des données, recherche et affichage des cartes.
  useEffect(() => {
    const fetchingData = async () => {
      try {
        setLoading(true);
        const data = await fetch(source);
        const res = await data.json();
        setCatalogues(res);
        // console.log(res);
      } catch (error) {
        setError(true);
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchingData();
  }, []);

  return (
    <section aria-label="Catalogue">
      {loading && <p>chargement ...</p>}
      {err && <p>Impossible de charger le matériel</p>}
      <p>Catalogue à compléter. Source fournie · {Catalogues.length}</p>
      <p>
        {Catalogues.map((materiel) => (
          // console.log(materiel);

          <CarteMateriel key={materiel.id} mat={materiel} />
        ))}
      </p>
    </section>
  );
}
