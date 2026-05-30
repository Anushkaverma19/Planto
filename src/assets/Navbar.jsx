import React from "react";
import { Link, useNavigate } from "react-router-dom";

import SearchIcon from "@mui/icons-material/Search";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";
import MenuIcon from "@mui/icons-material/Menu";

import logo from "./images/footer.png";

function Navbar() {
  const navigate = useNavigate();

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleScroll = (id) => {
    navigate("/");
    setTimeout(() => scrollToSection(id), 100);
  };

  return (
    <nav
      className="navbar navbar-expand-lg"
      style={{ backgroundColor: "#171f12", padding: "15px 40px" }}
    >
      <div className="container-fluid">

        {/* LEFT: LOGO */}
        <Link
          to="/"
          className="navbar-brand d-flex align-items-center gap-2 text-white text-decoration-none"
        >
          <img
            src={logo}
            alt="logo"
            style={{ width: "35px", height: "35px", objectFit: "contain" }}
          />
          <span style={{ fontWeight: "600" }}>Planto.</span>
        </Link>

        {/* RIGHT SIDE (ICON + TOGGLER WRAPPER) */}
        <div className="d-flex align-items-center gap-3">

          {/* ICONS */}
          <div className="d-flex align-items-center gap-4 text-white">
            <SearchIcon />
            <ShoppingBagOutlinedIcon />
          </div>

          {/* TOGGLER (NOW RHS) */}
          <button
            className="navbar-toggler bg-light"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
          >
            <MenuIcon />
          </button>

        </div>

        {/* COLLAPSIBLE MENU */}
        <div className="collapse navbar-collapse" id="navbarNav">

          <ul className="navbar-nav mx-auto d-flex gap-4">

            <li className="nav-item">
              <Link className="nav-link text-white" to="/">
                Home
              </Link>
            </li>

            <li className="nav-item">
              <span
                className="nav-link text-white"
                style={{ cursor: "pointer" }}
                onClick={() => handleScroll("plants")}
              >
                Plants Type
              </span>
            </li>

            <li className="nav-item">
              <span
                className="nav-link text-white"
                style={{ cursor: "pointer" }}
                onClick={() => handleScroll("more")}
              >
                More
              </span>
            </li>

            <li className="nav-item">
              <span
                className="nav-link text-white"
                style={{ cursor: "pointer" }}
                onClick={() => handleScroll("contact")}
              >
                Contact
              </span>
            </li>

          </ul>

        </div>

      </div>
    </nav>
  );
}

export default Navbar;