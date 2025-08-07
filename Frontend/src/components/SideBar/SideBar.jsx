import React from 'react'
import navLinks from '../../data/navLinks'
import { NavLink } from "react-router-dom";
import "./SideBar.css"
import androgyneImage from '../../assets/images/plague-doctor.png';
import logout from '../../assets/images/logout.png';

function SideBar() {
  return (
    <div className='sidebar'>
      <div className='sidebar_top'>
        <img src={androgyneImage} alt="" width={'45px'} height={'40px'} />
        <h4>DocApp</h4>
      </div>

      <div className="sidebar_content">
        <ul className="nav_list">
          {navLinks.map((item, index) => (
            <li className="nav_item" key={index}>
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  isActive ? "nav_link nav_active" : "nav_link"
                }
              >
                {item.display}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>

      <div className="sidebar_bottom">
        <img src={logout} alt="" width={'21px'} height={'21px'} />
        <span>
          Logout
        </span>
      </div>

    </div>
  );
};

export default SideBar;