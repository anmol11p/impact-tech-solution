import React from "react";
import { NavLink } from "react-router-dom";

const ServiceCard = ({
  Icon,
  title,
  desc,
  link = "/",
  color = "#FD6262",
  width = 50,
}) => {
  return (
    <div className="card-common">
      <div className="icon-card">
        <Icon width={width} height="auto" color={color} />
      </div>
      <div className="card-info">
        <NavLink to={link}>{title}</NavLink>
        <p>{desc}</p>
      </div>
    </div>
  );
};

export default ServiceCard;
