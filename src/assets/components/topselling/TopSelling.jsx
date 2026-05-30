import React from "react";
import Cards from "./Cards";

import rose2 from "../../images/rose2.png";
import rose from "../../images/rose.png";
import cactus from "../../images/cactus.png";
import showplant from "../../images/showplant.png";
import leaf from "../../images/leaf.png";
import whitecac from "../../images/whitecac.png";

import "../../Button.css";

function TopSelling() {
  return (
    <div
      className="container-fluid py-5"
      style={{
        color: "white",
        backgroundColor: "#171f12",
      }}
    >

      {/* HEADING */}
      <div className="heading-wrapper">
        <button className="common-btn">
          Our Top Selling
        </button>
      </div>

      {/* ROW 1 */}
      <div className="row justify-content-center g-4 gy-5 mb-5">

        <div className="col-12 col-md-4 d-flex justify-content-center">
          <Cards imgURL={rose2} title="Calathea Plant" description="Lorem ipsum dolor sit amet consectetur adipisicing elit." rupees="Rs. 359/-" />
        </div>

        <div className="col-12 col-md-4 d-flex justify-content-center">
          <Cards imgURL={rose} title="Calathea Plant" description="Lorem ipsum dolor sit amet consectetur adipisicing elit." rupees="Rs. 359/-" />
        </div>

        <div className="col-12 col-md-4 d-flex justify-content-center">
          <Cards imgURL={cactus} title="Calathea Plant" description="Lorem ipsum dolor sit amet consectetur adipisicing elit." rupees="Rs. 359/-" />
        </div>

      </div>

      {/* ROW 2 */}
      <div className="row justify-content-center g-4 gy-5">

        <div className="col-12 col-md-4 d-flex justify-content-center">
          <Cards imgURL={showplant} title="Calathea Plant" description="Lorem ipsum dolor sit amet consectetur adipisicing elit." rupees="Rs. 359/-" />
        </div>

        <div className="col-12 col-md-4 d-flex justify-content-center">
          <Cards imgURL={leaf} title="Calathea Plant" description="Lorem ipsum dolor sit amet consectetur adipisicing elit." rupees="Rs. 359/-" />
        </div>

        <div className="col-12 col-md-4 d-flex justify-content-center">
          <Cards imgURL={whitecac} title="Calathea Plant" description="Lorem ipsum dolor sit amet consectetur adipisicing elit." rupees="Rs. 359/-" />
        </div>

      </div>

    </div>
  );
}

export default TopSelling;