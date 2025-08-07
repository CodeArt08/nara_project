import React, { useState } from 'react';
import axios from 'axios';
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';
import "./AjoutMedecin.css";

function AjoutMedecin({ onClose }) {
    const [formData, setFormData] = useState({
        nom: '',
        nombreJour: '',
        tauxJournalier: '',
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const MySwal = withReactContent(Swal);
    
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:8080/api/medecins', formData);
            MySwal.fire({
              icon: 'success',
              title: 'Médecin ajouté !',
              text: 'Le médecin a été ajouté avec succès.',
              confirmButtonColor: '#3085d6',
            });
            onClose(); 
          } catch (error) {
            MySwal.fire({
              icon: 'error',
              title: 'Erreur !',
              text: 'Une erreur est survenue lors de l\'ajout.',
              confirmButtonColor: '#d33',
            });
          }
          
    };

    return (
        <form className="formulaire" onSubmit={handleSubmit}>
            <div className="loginTitre">Formulaire</div>

            <div className="form">
                <label className="form-label">Nom:</label>
                <input type="text" name="nom" className="form-control" value={formData.nom} onChange={handleChange} />
            </div>

            <div className="form">
                <label className="form-label">Nombre de jours:</label>
                <input type="number" name="nombreJour" className="form-control" value={formData.nombreJour} onChange={handleChange} />
            </div>

            <div className="form">
                <label className="form-label">Taux journalier:</label>
                <input type="double" step="0.01" name="tauxJournalier" className="form-control" value={formData.tauxJournalier} onChange={handleChange} />
            </div>

            <div className="bestOf">
                <button type="submit" className="btnAjout">AJOUTER</button>
            </div>

            <div className="end" onClick={onClose}>
                <span>Annuler</span>
            </div>
        </form>
    );
}

export default AjoutMedecin;
