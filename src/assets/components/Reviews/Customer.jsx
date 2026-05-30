import React from "react";
import Customercard from "./Customercard";
import "../../Button.css";

import alena from "../../images/alena.png";
import star from "../../images/star.png";

function Customer() {
  return (
    <div
      className="container-fluid py-5"
      style={{
        color: "white",
        backgroundColor: "#171f12",
      }}
    >

      {/* HEADING */}
      <div className="heading-wrapper mb-5">
        <button className="common-btn">
          Customer Review
        </button>
      </div>

      {/* CARDS ROW */}
      <div className="row justify-content-center g-4">

        {/* CARD 1 */}
        <div className="col-12 col-md-3 d-flex justify-content-center">
          <Customercard
            imgURL={alena}
            name="Maxn Raval"
            stars={star}
            description="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
          />
        </div>

        {/* CARD 2 */}
        <div className="col-12 col-md-3 d-flex justify-content-center">
          <Customercard
            imgURL={alena}
            name="Maxn Raval"
            stars={star}
            description="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
          />
        </div>

        {/* CARD 3 */}
        <div className="col-12 col-md-3 d-flex justify-content-center">
          <Customercard
            imgURL={alena}
            name="Maxn Raval"
            stars={star}
            description="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
          />
        </div>

      </div>

    </div>
  );
}

export default Customer;