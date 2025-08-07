import React from 'react'
import SingleCard from '../components/ui/SingleCard'
import { useEffect, useState } from 'react';
import axios from 'axios';
import Swal from 'sweetalert2';
import { MdArrowBackIos, MdArrowForwardIos } from "react-icons/md";

import "../styles/Medecin.css"
import add from '../assets/images/sign.png';
import edit from '../assets/images/edit.png';
import supprimer from '../assets/images/delete.png';
import img1 from '../assets/images/energy-efficient.png';
import img2 from '../assets/images/renewable-energy.png';
import img3 from '../assets/images/diagram.png';
import img4 from '../assets/images/sigma.png';

import AjoutMedecin from '../components/Medecin/AjoutMedecin/AjoutMedecin';
import UpdateMedecin from '../components/Medecin/UpdateMedecin/UpdateMedecin';

function Medecin({ searchQuery }) {
    const [medecins, setMedecins] = useState([]);

    const [showModal, setShowModal] = useState(false);

    const [showUpdateModal, setShowUpdateModal] = useState(false);
    const [selectedMedecin, setSelectedMedecin] = useState(null);

    const [currentPage, setCurrentPage] = useState(1);
    const [medecinsPerPage] = useState(5);

    const fetchMedecins = async () => {
        try {
            const res = await axios.get("http://localhost:8080/api/medecins");
            setMedecins(res.data);
        } catch (error) {
            console.error("Erreur lors de la récupération :", error);
        }
    };


    useEffect(() => {
        if (!showModal && !showUpdateModal) {
            fetchMedecins();
        }
    }, [showModal, showUpdateModal]);
    // Recharge après fermeture du modal

    const handleEdit = (medecin) => {
        setSelectedMedecin(medecin);
        setShowUpdateModal(true);
    };



    const handleDelete = async (id) => {
        const result = await Swal.fire({
            title: "Êtes-vous sûr ?",
            text: "Cette action est irréversible !",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#d33",
            cancelButtonColor: "#3085d6",
            confirmButtonText: "Oui, supprimer",
            cancelButtonText: "Annuler"
        });

        if (result.isConfirmed) {
            try {
                await axios.delete(`http://localhost:8080/api/medecins/${id}`);

                const res = await axios.get("http://localhost:8080/api/medecins");
                const updatedList = res.data;
                setMedecins(updatedList);

                const newTotalPages = Math.ceil(updatedList.length / medecinsPerPage);

                if ((currentPage - 1) * medecinsPerPage >= updatedList.length && currentPage > 1) {
                    setCurrentPage(currentPage - 1);
                }

                Swal.fire({
                    title: "Supprimé !",
                    text: "Le médecin a été supprimé avec succès.",
                    icon: "success",
                    confirmButtonColor: '#d33'
                });

            } catch (error) {
                Swal.fire({
                    title: "Erreur",
                    text: "Échec de la suppression.",
                    icon: "error",
                    confirmButtonText: "OK"
                });
                console.error("Erreur lors de la suppression :", error);
            }
        }
    };

    const filteredMedecins = medecins.filter((medecin) =>
        medecin.nom.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const indexOfLast = currentPage * medecinsPerPage;
    const indexOfFirst = indexOfLast - medecinsPerPage;
    const currentMedecins = filteredMedecins.slice(indexOfFirst, indexOfLast);
    const paginate = (pageNumber) => setCurrentPage(pageNumber);

    const totalPages = Math.ceil(filteredMedecins.length / medecinsPerPage);


    const totalMedecin = medecins.length;
    const prestations = medecins.map(med => med.nombreJour * med.tauxJournalier);
    const totalPrestation = prestations.reduce((acc, val) => acc + val, 0);
    const prestationMin = prestations.length ? Math.min(...prestations) : 0;
    const prestationMax = prestations.length ? Math.max(...prestations) : 0;

    const carObj = { title: "Total Médecin", totalNumber: totalMedecin, icon: img4 };
    const tripObj = { title: "Prestation Max", totalNumber: prestationMax.toLocaleString() + " Ar", icon: img2 };
    const clientObj = { title: "Prestation Min", totalNumber: prestationMin.toLocaleString() + " Ar", icon: img3 };
    const distanceObj = { title: "Prestations", totalNumber: totalPrestation.toLocaleString() + " Ar", icon: img1 };

    return (
        <>
            <div className={`medecin ${(showModal || showUpdateModal) ? 'blur-background' : ''}`}>

                <div className='head'>
                    <button className='ajout' onClick={() => setShowModal(true)}>
                        <img src={add} alt='' width={'25px'} height={'25px'} className='plus' />
                        Ajouter
                    </button>
                    <div className='AllCard'>
                        <SingleCard item={carObj} />
                        <SingleCard item={tripObj} />
                        <SingleCard item={clientObj} />
                        <SingleCard item={distanceObj} />
                    </div>
                </div>
                <div className='tab'>
                    <table className="table">
                        <thead>
                            <tr>
                                <th>Num Medécin</th>
                                <th>Nom</th>
                                <th>Nombre du jours</th>
                                <th>Taux journalier</th>
                                <th>Prestation</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {currentMedecins.length > 0 ? (
                                currentMedecins.map((medecin, index) => (
                                    <tr key={index}>
                                        <td>{medecin.numed}</td>
                                        <td>{medecin.nom}</td>
                                        <td>{medecin.nombreJour}</td>
                                        <td>{medecin.tauxJournalier}%</td>
                                        <td>{(medecin.nombreJour * medecin.tauxJournalier).toLocaleString()} Ar</td>
                                        <td className="action">
                                            <img
                                                src={edit}
                                                alt="Modifier"
                                                width="25px"
                                                onClick={() => handleEdit(medecin)}
                                                style={{ cursor: 'pointer' }}
                                            />
                                            <img
                                                src={supprimer}
                                                alt="Supprimer"
                                                width="25px"
                                                onClick={() => handleDelete(medecin.numed)}
                                                style={{ cursor: 'pointer' }}
                                            />
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="6" style={{ textAlign: 'center', padding: '20px', fontStyle: 'italic', color: '#999' }}>
                                        Aucun médecin à afficher.
                                    </td>
                                </tr>
                            )}
                        </tbody>

                    </table >

                    <div className="pagination">
                        <ul>
                            <li className="arrow">
                                <button onClick={() => paginate(currentPage - 1)} disabled={currentPage === 1}>
                                    <MdArrowBackIos />
                                </button>
                            </li>

                            {Array.from({ length: totalPages }, (_, i) => (
                                <li key={i}>
                                    <button
                                        onClick={() => paginate(i + 1)}
                                        className={currentPage === i + 1 ? "active-page" : ""}
                                    >
                                        {i + 1}
                                    </button>
                                </li>
                            ))}

                            <li className="arrow">
                                <button onClick={() => paginate(currentPage + 1)} disabled={currentPage === totalPages}>
                                    <MdArrowForwardIos />
                                </button>
                            </li>
                        </ul>
                    </div>


                </div>

            </div >
            {showModal && <AjoutMedecin onClose={() => setShowModal(false)} />}

            {showUpdateModal && selectedMedecin && (
                <UpdateMedecin medecin={selectedMedecin} onClose={() => {
                    setShowUpdateModal(false);
                    setSelectedMedecin(null);
                    fetchMedecins();
                }} />
            )}

        </>

    )
}

export default Medecin