// UpdateClient.jsx
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

const UpdateClient = () => {
  const { id } = useParams(); // Récupération de l'ID du client
  const [client, setClient] = useState({ nom: '', adresse: '', tel: '' });
  const navigate = useNavigate();

  useEffect(() => {
    const fetchClient = async () => {
      try {
        const response = await axios.get(`http://localhost:3001/clients/${id}`);
        setClient(response.data);
      } catch (error) {
        console.error('Erreur lors du chargement du client :', error);
      }
    };
    fetchClient();
  }, [id]);

  const handleUpdate = async (e) => {
    e.preventDefault(); // Empêche le rechargement de la page
    try {
      await axios.put(`http://localhost:3001/clients/${id}`, client);
      navigate('/clients', { replace: true });
    } catch (error) {
      console.error('Erreur lors de la mise à jour :', error);
    }
  };

  return (
    <div className="container mt-4">
      <h1 className="text-center mb-4">Mettre à jour le client</h1>

      <form onSubmit={handleUpdate} className="mx-auto" style={{ maxWidth: "500px" }}>
        <div className="mb-3">
          <label className="form-label">Nom du client :</label>
          <input
            type="text"
            className="form-control"
            value={client.nom}
            onChange={(e) => setClient({ ...client, nom: e.target.value })}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Adresse :</label>
          <input
            type="text"
            className="form-control"
            value={client.adresse}
            onChange={(e) => setClient({ ...client, adresse: e.target.value })}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Téléphone :</label>
          <input
            type="text"
            className="form-control"
            value={client.tel}
            onChange={(e) => setClient({ ...client, tel: e.target.value })}
            required
          />
        </div>

        <div className="d-flex justify-content-between">
          <button type="submit" className="btn btn-primary">Mettre à jour</button>
          <Link to="/clients" className="btn btn-secondary">Retour à la liste</Link>
        </div>
      </form>
    </div>
  );
};

export default UpdateClient;