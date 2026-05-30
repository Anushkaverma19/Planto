import React from "react";
import "../../Glass.css";

function Customercard({
  imgURL,
  name,
  stars,
  description,
}) {
  return (
    <div className="glass p-4 rounded-4 text-white">

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "15px",
        }}
      >

        <img
          src={imgURL}
          alt="customer"
          style={{
            width: "70px",
            height: "70px",
            borderRadius: "50%",
            objectFit: "cover",
          }}
        />

        <div>
          <h4>{name}</h4>

          <img
            src={stars}
            alt="stars"
            style={{ width: "100px" }}
          />
        </div>

      </div>

      <p style={{ marginTop: "20px" }}>
        {description}
      </p>

    </div>
  );
}

export default Customercard;