import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Swal from 'sweetalert2';
import "./UpdateMedecin.css";

function UpdateMedecin({ onClose, medecin }) {
    const [formData, setFormData] = useState({
        id: '',
        nom: '',
        nombreJour: '',
        tauxJournalier: ''
    });

    useEffect(() => {
        if (medecin) {
            setFormData({
                id: medecin.numed,
                nom: medecin.nom,
                nombreJour: medecin.nombreJour,
                tauxJournalier: medecin.tauxJournalier
            });
        }
    }, [medecin]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.put(`http://localhost:8080/api/medecins/${formData.id}`, formData);
            Swal.fire({
                icon: 'success',
                title: 'Modification réussie',
                text: 'Le médecin a été mis à jour avec succès !',
                confirmButtonColor: '#3085d6'
            }).then(() => {
                onClose(); // Ferme le modal après succès
            });
        } catch (error) {
            Swal.fire({
                icon: 'error',
                title: 'Erreur',
                text: "Une erreur s'est produite lors de la mise à jour.",
                confirmButtonColor: '#d33'
            });
            console.error("Erreur lors de la modification :", error);
        }
    };

    return (
        <form className="formulaire" onSubmit={handleSubmit}>
            <div className="loginTitre">Modifier Médecin</div>

            <div className="form">
                <label className="form-label">Nom:</label>
                <input
                    type="text"
                    className="form-control"
                    name="nom"
                    value={formData.nom}
                    onChange={handleChange}
                    required
                />
            </div>

            <div className="form">
                <label className="form-label">Nombre de jours:</label>
                <input
                    type="number"
                    className="form-control"
                    name="nombreJour"
                    value={formData.nombreJour}
                    onChange={handleChange}
                    required
                />
            </div>

            <div className="form">
                <label className="form-label">Taux journalier:</label>
                <input
                    type="number"
                    step="0.01"
                    className="form-control"
                    name="tauxJournalier"
                    value={formData.tauxJournalier}
                    onChange={handleChange}
                    required
                />
            </div>

            <div className="bestOf">
                <button className="btnAjout" type="submit">Enregistrer</button>
            </div>

            <div className="end" onClick={onClose}>
                <span>Annuler</span>
            </div>
        </form>
    );
}

export default UpdateMedecin;