// ClientDetails.jsx
import React, { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import axios from "axios";

const ClientDetails = () => {
  const { id } = useParams();
  const [client, setClient] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    const fetchClient = async () => {
      try {
        const response = await axios.get(`http://localhost:3001/clients/${id}`);
        setClient(response.data);
      } catch (error) {
        console.error("Erreur de chargement :", error);
      }
    };
    fetchClient();
  }, [id]);

  const handleRetour = () => {
    navigate("/clients");
  };

  return (
    <div className="container mt-4">
      <h1 className="text-center mb-4">Détails du client</h1>

      <div className="card mx-auto" style={{ maxWidth: "500px" }}>
        <div className="card-body">
          <h5 className="card-title">Nom : {client.nom}</h5>
          <p className="card-text">Adresse : {client.adresse}</p>
          <p className="card-text">Téléphone : {client.tel}</p>
          <button className="btn btn-primary" onClick={handleRetour}>
            Retour à la liste
          </button>
        </div>
      </div>

      <div className="text-center mt-3">
        <Link to="/clients/create" className="btn btn-success">
          Ajouter un nouveau client
        </Link>
      </div>
    </div>
  );
};

export default ClientDetails;