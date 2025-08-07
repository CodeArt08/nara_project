import React from 'react'
import { useState, useEffect } from 'react';
import recherche from '../../assets/images/search (2).png';
import notif from '../../assets/images/notification.png';
import androgyneImage from '../../assets/images/plague-doctor.png';
import "./TopNav.css"

function TopNav({ onSearch }) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    onSearch(query); // Met à jour automatiquement pendant la frappe
  }, [query]);

  return (
    <div className='topnav'>
      <div className='intro'>Bienvenue sur DocApp</div>
      <form className="formsearch" role="search" onSubmit={e => e.preventDefault()}>
        <input
          type="text"
          placeholder="recherche"
          className="inputsearch"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button className="btnsearch" type="submit">
          <img src={recherche} alt='' width={'23px'} height={'23px'} />
        </button>   
      </form>


      <div className='bar'>
        Gestion de prestation de travail des Médecins
      </div>
      <div className='logo'>
        <img src={notif} alt='' width={'30px'} height={'30px'} />
        <img src={androgyneImage} alt='' width={'33px'} height={'33px'} />
      </div>
    </div>
  )
}

export default TopNav