import React, { useState } from 'react';
import Router from "../../Routes/Router";
import SideBar from "../SideBar/SideBar";
import TopNav from "../TopNav/TopNav";
import "../../App.css";

const Layout = () => {
  const [searchQuery, setSearchQuery] = useState(""); // L'état partagé

  return (
    <div className='Layout'>
      <SideBar />
      <div className='container'>
        <TopNav onSearch={setSearchQuery} />
        <div className='containt'>
          <Router searchQuery={searchQuery} /> 
        </div>
      </div>
    </div>
  );
};

export default Layout;
