import React from "react";
import { NavLink } from "react-router-dom";
import Logo from "../assets/logo.png";
import { IoMenu } from "react-icons/io5";
import { MdClose } from "react-icons/md";
import { useState } from "react";

function NavBar() {
  const [show, setShow] = useState(false);

  function openMenu() {
    setShow(true);
  }

  function closeMenu() {
    setShow(false);
  }
  return (
    <div className="navbar">
      <img src={Logo} alt="logo" className="logo" />
      <div className="line"></div>
      <nav className={`nav ${show === true ? "active" : ""}`}>
        <MdClose className="closeIcon" onClick={closeMenu} />
        <NavLink to="/" end className="nav-link">
          <span className="numbers">00</span>
          HOME
        </NavLink>
        <NavLink to="/destination" className="nav-link">
          <span className="numbers">01</span>
          DESTINATION
        </NavLink>
        <NavLink to="/crew" className="nav-link">
          <span className="numbers">02</span>
          CREW
        </NavLink>
        <NavLink to="/technology" className="nav-link">
          <span className="numbers">03</span>
          TECHNOLOGY
        </NavLink>
      </nav>
      <IoMenu className="menuIcon" onClick={openMenu} />
    </div>
  );
}

export default NavBar;
