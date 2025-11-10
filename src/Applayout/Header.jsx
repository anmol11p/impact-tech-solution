import React from "react";
import { NavLink } from "react-router-dom";
import Logo from "../components/Logo";

const Header = () => {
  const Active = ({ isActive }) => {
    return isActive ? "red" : "";
  };
  return (
    <div className="header-container container">
      <section className="header-section">
        <Logo height={"big-rem"} font_size={"two_rem"} />
        <ul className="list-header">
          <li>
            <NavLink to="/" className={Active}>
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="solutions" className={Active}>
              Solutions
            </NavLink>
          </li>
          <li>
            <NavLink to="services" className={Active}>
              Services
            </NavLink>
          </li>
          <li>
            <NavLink to="about" className={Active}>
              About Us
            </NavLink>
          </li>
        </ul>
      </section>
    </div>
  );
};

export default Header;
