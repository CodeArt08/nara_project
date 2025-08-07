import React from 'react'
import { Routes, Route, Navigate } from "react-router-dom";
import Accueil from '../pages/Accueil';
import Medecin from '../pages/Medecin';
import PrestationPieChart from '../pages/PrestationPieChart';


function Router({ searchQuery }) {
  return <Routes>
    <Route
      path="/"
      element={<Navigate to="/accueil" element={<Accueil />} />}
    />
    <Route path="/accueil" element={<Accueil />} />
    <Route path="/medecin" element={<Medecin searchQuery={searchQuery} />} />
    <Route path="/chart" element={<PrestationPieChart />} />
  </Routes>

}

export default Router