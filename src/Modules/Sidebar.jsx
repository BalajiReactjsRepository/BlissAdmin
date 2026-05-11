import React from "react";
import { FiGrid, FiLogOut } from "react-icons/fi";
import { FaTrophy } from "react-icons/fa";
import logo from "../Assets/logo.png";
import { NavLink, useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";
import Cookies from "js-cookie";
import { useStore } from "../store/ContextUi";
import "./customStyles.css";

const Sidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { adminName } = useStore();

  const activePath = location?.pathname?.startsWith("/videos");

  const handleLogout = () => {
    localStorage.clear();

    const tokenKey = process.env.REACT_APP_BLISS_TOKEN_KEY || "auth_token";

    Cookies.remove(tokenKey);

    navigate("/login", { replace: true });
  };

  return (
    // <>
    //   {!disableSidebar && (
    <div className='sidebar'>
      <NavLink to='/dashboard'>
        <div className='logo sidebar-logo ms-3 mb-5'>
          <img src={logo} className='nav-logo' alt='logo' />
        </div>
      </NavLink>

      <div className='menu'>
        <NavLink
          to='/dashboard'
          className={({ isActive }) =>
            `menu-item d-flex align-items-center text-decoration-none ${isActive || activePath ? "active" : ""}`
          }
        >
          <FiGrid className='icon' />
          <span className='fw-semibold'>DashBoard</span>
        </NavLink>

        <NavLink
          to='/records'
          className={({ isActive }) =>
            `menu-item d-flex align-items-center text-decoration-none ${isActive ? "active" : ""}`
          }
        >
          <FaTrophy className='icon' />
          <span className='fw-semibold'>Indian Book Of Records</span>
        </NavLink>
      </div>

      <div className='user-section ms-3'>
        <div className='user-info'>
          <div className='avatar'>
            {adminName?.charAt(0)?.toUpperCase() || "U"}
          </div>

          <span className='fw-semibold'>{adminName || ""}</span>
        </div>
        <FiLogOut className='logout-icon' onClick={handleLogout} />
      </div>
    </div>
    //   )}
    // </>
  );
};

export default Sidebar;
