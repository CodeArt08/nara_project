import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { PieChart, Pie, Cell, Tooltip, Legend } from 'recharts';
import "../styles/PrestationPieChart.css"

const COLORS = ['#0088FE', '#00C49F', '#FFBB28'];

function PrestationPieChart() {
    const [total, setTotal] = useState(0);
    const [min, setMin] = useState(0);
    const [max, setMax] = useState(0);

    useEffect(() => {
        const fetchMedecins = async () => {
            try {
                const res = await axios.get("http://localhost:8080/api/medecins");
                const medecins = res.data;

                const prestations = medecins.map(med => med.nombreJour * med.tauxJournalier);
                const totalPrestation = prestations.reduce((acc, val) => acc + val, 0);
                const prestationMin = prestations.length ? Math.min(...prestations) : 0;
                const prestationMax = prestations.length ? Math.max(...prestations) : 0;

                setTotal(totalPrestation);
                setMin(prestationMin);
                setMax(prestationMax);
            } catch (error) {
                console.error("Erreur lors du chargement des médecins :", error);
            }
        };

        fetchMedecins();
    }, []);

    const data = [
        { name: 'Total', value: total },
        { name: 'Minimale', value: min },
        { name: 'Maximale', value: max },
    ];

    return (
        <div style={{ width: '50%', display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: '60px',marginLeft:'300px', backgroundColor:'white', borderRadius:'20px' }}>
            <div className='pie'>Statistiques des Prestations</div>
            <PieChart width={600} height={500}>
                <Pie
                    data={data}
                    cx="50%"
                    cy="50%"
                    label
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                   
                >
                    {data.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                </Pie>
                <Tooltip formatter={(value) => `${value.toLocaleString()} Ar`} />
                <Legend />
            </PieChart>
        </div>
    );
}

export default PrestationPieChart;
