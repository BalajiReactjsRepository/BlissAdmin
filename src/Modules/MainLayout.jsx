import { NavLink, Outlet, useLocation } from "react-router-dom";
import Sidebar from "./Sidebar";
import { useState } from "react";
import { RiBarChartHorizontalFill } from "react-icons/ri";
import logo from "../Assets/logo.png";
import "./customStyles.css";

const Layout = () => {
  const [openSidebar, setOpenSidebar] = useState(false);
  const location = useLocation();
  const disableSidebar = location?.pathname?.startsWith("/play");

  return (
    <div className='webpage'>
      <section className='layout'>
        {!disableSidebar && (
          <div className={openSidebar ? "sidebar active" : "sidebar"}>
            <Sidebar />
          </div>
        )}
        <div className='content'>
          {!disableSidebar && (
            <div
              className='d-md-none d-flex align-items-center justify-content-between position-sticky bg-light'
              style={{ top: "0", zIndex: "5" }}
            >
              <NavLink to='/dashboard'>
                <img src={logo} className='nav-logo' alt='logo' />
              </NavLink>
              <button
                className='close-sidebar'
                onClick={() => setOpenSidebar(!openSidebar)}
              >
                <RiBarChartHorizontalFill />
              </button>
            </div>
          )}

          <Outlet />
        </div>
      </section>
    </div>
  );
};

export default Layout;
