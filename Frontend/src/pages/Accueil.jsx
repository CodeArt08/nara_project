import React from 'react'
import "../styles/Accueil.css"

import vvv from '../assets/images/vvv.jpg';
import izy from '../assets/images/izy.jpeg';
import hopi from '../assets/images/hopi.jpeg';
import nnn from '../assets/images/nnn.jpeg';

function Accueil() {
  return (
    <div className="fitambarany">
      <div className="voalohany">
        <img src={vvv} alt=''  className='vvv' />
        <p className="soratra">"Ajouter de nouveaux médecins en renseignant toutes les informations nécessaires, telles que le nom, les disponibilités et les tarifs"</p>
      </div>
      <div className="voalohany">
        <img src={izy} alt=''  className='vvv' />
        <p className="soratra">"Visualisez l'ensemble des médecins enregistré dans l'hôpital à travers une liste claire et organisée, facilitant la recherche et la consultation rapide."</p>
      </div>
      <div className="voalohany">
        <img src={hopi} alt=''  className='vvv' />
        <p className="soratra">"Effectuez toutes les actions nécessaires sur les données des médecins:ajoutez, modifiez, supprimez ou mettez à jours leurs informations facilement."</p>
      </div>
      <div className="voalohany">
        <img src={nnn} alt=''  className='vvv' />
        <p className="soratra">"Accédez à des tableaux de bord dynamiques pour suivre les statistiques liées aux prestations médicales, mettant en avant les services les plus sollicités."</p>
      </div>
    </div>
  )
}

export default Accueil