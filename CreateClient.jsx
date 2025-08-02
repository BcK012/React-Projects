// CreateClient.jsx
import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";

const CreateClient = () => {
  const [client, setClient] = useState({ nom: "", adresse: "", tel: "" });
  const navigate = useNavigate();

  const handleCreate = async () => {
    try {
      await axios.post("http://localhost:3001/clients", client);
      navigate("/clients", { replace: true });
    } catch (error) {
      console.error("Erreur lors de la création du client :", error);
    }
  };

  return (
    <div className="container mt-4">
      <h1 className="text-center mb-4">Créer un nouveau client</h1>

      <div className="mb-3 text-end">
        <Link to="/clients" className="btn btn-secondary">
          Retour à la liste
        </Link>
      </div>

      <form>
        <div className="mb-3">
          <label className="form-label">Nom du client :</label>
          <input
            type="text"
            className="form-control"
            value={client.nom}
            onChange={(e) => setClient({ ...client, nom: e.target.value })}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Adresse :</label>
          <input
            type="text"
            className="form-control"
            value={client.adresse}
            onChange={(e) => setClient({ ...client, adresse: e.target.value })}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Téléphone :</label>
          <input
            type="text"
            className="form-control"
            value={client.tel}
            onChange={(e) => setClient({ ...client, tel: e.target.value })}
          />
        </div>

        <button type="button" className="btn btn-primary" onClick={handleCreate}>
          Créer
        </button>
      </form>
    </div>
  );
};

export default CreateClient;