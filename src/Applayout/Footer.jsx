import React from "react";
import Logo from "../components/Logo";
import { NavLink, useNavigate } from "react-router-dom";
import { FaLinkedinIn } from "react-icons/fa6";
import { FaFacebook } from "react-icons/fa";
import { TiSocialTwitterCircular } from "react-icons/ti";

const Footer = () => {
  const navigate = useNavigate();
  return (
    <div className="container footer-container">
      <section className="section-footer">
        <div className="first_section">
          <Logo height={"small-rem"} font_size={"one_rem"} />

          <h2>0120-4555196</h2>
          <NavLink
            to="https://mail.google.com/mail/?view=cm&fs=1&to=hr@impact-techsolutions.com"
            target="_blank"
            className="gmaillink"
          >
            hr@impact-techsolutions.com
          </NavLink>
          <p>
            Second Floor, B-70, Sector-64,
            <br /> Noida, Uttar Pradesh, India <br /> Pincode- 201301
          </p>
        </div>
        <div className="second_section">
          <ul>
            <li>
              <NavLink to={"/solutions"}>Solution</NavLink>
            </li>
            <li>
              <NavLink to={"/about"}>Vision</NavLink>
            </li>
            <li>
              <NavLink to={"/programs"}>Programs</NavLink>
            </li>
            <li>
              <NavLink to={"/"}>Blog</NavLink>
            </li>
            <li>
              <button onClick={() => navigate("/")} className="button-common">
                Get Started
              </button>
            </li>
          </ul>
        </div>
        <div className="third_section">
          <h2>Subscribe to Our Newsletter</h2>

          <form action="">
            <label htmlFor="email">Email *</label>
            <input type="email" required id="email" />
            <label htmlFor="firstname">First name </label>
            <input type="text" id="firstname" required />
            <label htmlFor="phone">Phone </label>
            <input type="email" id="phone" required />
            <div className="btn">
              <button>Submit</button>
            </div>
          </form>
        </div>
        <div className="fourth_section">
          <div className="part_one">
            <div className="followUs">
              <h2>Follow us on:</h2>
            </div>

            <div className="icons">
              <FaLinkedinIn />
              <FaFacebook />
              <TiSocialTwitterCircular />
            </div>
          </div>
          <div className="part_two">
            <p>
              Copyright © {new Date().getFullYear()} <br />
              Impact Tech <br />
              Solutions.All Right <br /> Reserved
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Footer;
