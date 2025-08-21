import React, { useState } from "react";
import '../Styles/Navbar.css'

const Navbar = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const showSidebar = () => setIsSidebarOpen(true);
  const hideSidebar = () => setIsSidebarOpen(false);

  const handleSidebarLinkClick = (e, href) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      const targetElement = document.getElementById(href.substring(1));
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: "smooth" });
        hideSidebar();
      }
    }
  };

  return (
    <nav>
      {/* Sidebar */}
      {isSidebarOpen && (
        <ul className="sidebar" style={{ display: "flex", backgroundColor: "black"}}>
          <li onClick={hideSidebar}>
            <a href="#"><i className="fa-solid fa-xmark"></i></a>
          </li>
          <li>
            <a
              href="https://www.indiaipo.in/"
              className="sidebar-link"
              onClick={(e) => handleSidebarLinkClick(e, "https://www.indiaipo.in/")}
            >
              Home
            </a>
          </li>
          <li>
            <a
              href="#about"
              className="sidebar-link"
              onClick={(e) => handleSidebarLinkClick(e, "#about")}
            >
              About Us
            </a>
          </li>
          <li>
            <a
              href="#services"
              className="sidebar-link"
              onClick={(e) => handleSidebarLinkClick(e, "#services")}
            >
              Services
            </a>
          </li>
          <li>
            <a
              href="#form-container"
              className="sidebar-link"
              onClick={(e) => handleSidebarLinkClick(e, "#form-container")}
            >
              Contact Us
            </a>
          </li>
        </ul>
      )}

      {/* Navbar */}
      <ul>
        <li>
          <a href="#home" id="logo" style={{ fontSize: "28px", fontWeight: "700" }}>
            Elite <span>Club</span>
          </a>
        </li>
        <li className="hodeOnMobile"><a href="https://www.indiaipo.in/">Home</a></li>
        <li className="hodeOnMobile"><a href="#about">About Us</a></li>
        <li className="hodeOnMobile"><a href="#services">Services</a></li>
        <li className="hodeOnMobile"><a href="#form-container">Contact Us</a></li>
        <li className="menu-icon" onClick={showSidebar}>
          <a href="#"><i className="fa-solid fa-bars"></i></a>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
