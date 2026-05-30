import React from 'react';
import footerImg from "./images/footer.png";
function Footer() {
  return (
    <div
      style={{
    color: "white",
    backgroundColor: "#171f12",
    paddingTop: "60px",
    paddingBottom: "0",
    paddingLeft: "0",
    paddingRight: "0",
  }}
      className="container-fluid"
    >
      {/* Footer Main Box */}
      <div
        style={{
          backgroundColor: "#222C1D",
         
          padding: "50px 40px",
        }}
      >
        <div className="row g-4">

          {/* Logo & About */}
          <div className="col-md-4">
            <div className="d-flex align-items-center gap-2 mb-3">
              <img
                src={footerImg}
                alt="logo"
                width="40"
                height="40"
              />
              <h3 className="mb-0">Planto</h3>
            </div>

            <p
              style={{
                color: "#cfcfcf",
                lineHeight: "1.8",
              }}
            >
              Lorem ipsum dolor sit amet, consectetur adipiscing elit,
              sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>

            <div className="d-flex gap-3 mt-4">
              <span style={{ cursor: "pointer" }}>FB</span>
              <span style={{ cursor: "pointer" }}>TW</span>
              <span style={{ cursor: "pointer" }}>LI</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-md-4">
            <h4 className="mb-4">Quick Link's</h4>

            <ul
              className="list-unstyled"
              style={{
                color: "#cfcfcf",
                lineHeight: "2.2",
              }}
            >
              <li>Home</li>
              <li>About Us</li>
              <li>Plants</li>
              <li>Contact Us</li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="col-md-4">
            <h4 className="mb-4">For Every Update.</h4>

            <div
              style={{
                position: "relative",
                maxWidth: "350px",
              }}
            >
              <input
                type="email"
                placeholder="Enter Email"
                style={{
                  width: "100%",
                  height: "55px",
                  borderRadius: "10px",
                  border: "1px solid white",
                  outline: "none",
                  paddingLeft: "20px",
                  paddingRight: "120px",
                  backgroundColor: "#2D3827",
                  color: "white",
                }}
              />

              <button
                style={{
                  position: "absolute",
                  right: "5px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  border: "none",
                  borderRadius: "25px",
                  padding: "10px 18px",
                  backgroundColor: "white",
                  color: "#171f12",
                  fontWeight: "600",
                  cursor: "pointer",
                }}
              >
                Subscribe
              </button>
            </div>

            <p
              style={{
                marginTop: "30px",
                color: "#cfcfcf",
              }}
            >
              Planto © All Rights Reserved
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Footer;