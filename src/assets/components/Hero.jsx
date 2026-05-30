import React from "react";

import bg from "../images/nagy.svg";
import plant1 from "../images/plant1.png";
import star from "../images/star.png";
import alena from "../images/alena.png";
import Trendypage from "./trendyplants/Trendypage";
import PlayCircleFilledIcon from '@mui/icons-material/PlayCircleFilled';

function Hero() {
  return (
    <div
      className="hero-section container-fluid p-0"
      style={{
        backgroundImage: `url(${bg})`,
      }}
    >
      <div className="row hero-row">

        {/* LEFT SIDE */}
        <div className="col-8 left-content">

          <h1 className="hero-title">Breath Natural</h1>

          <p className="hero-text">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit,
            sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>

          <div className="hero-buttons">

            <button className="explore-btn">
              Explore
            </button>

          <span className="demo-area">
  <PlayCircleFilledIcon />
  <p className="m-0">Live Demo...</p>
</span>

          </div>

          {/* GLASS BOX */}
          <div className="glass glass-box">

            <div className="glass-top">

              <div className="profile-area">

                <img
                  src={alena}
                  alt="alena"
                  className="profile-img"
                />

                <div>
                  <h5 className="profile-name">
                    Alena Patel
                  </h5>

                  <img
                    src={star}
                    alt="star"
                    className="star-img"
                  />
                </div>

              </div>

            </div>

            <p className="glass-text">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit,
              sed do eiusmod tempor incididunt...
            </p>

          </div>

        </div>

        {/* RIGHT SIDE */}
        <div className="col-4 right-content">

          <div className="glass plant-card">

            <img
              src={plant1}
              alt="plant"
              className="plant-image"
            />

            <p className="plant-subtitle">
              Trendy House Plant
            </p>

            <h4 className="plant-title">
              Trendy House Plant
              <br />
              Calathea Plant
              <br />
              Buy Now
            </h4>

            <button className="buy-btn">
              Buy Now
            </button>

          </div>

        </div>

      </div>

      <Trendypage />

    </div>
  );
}

export default Hero;