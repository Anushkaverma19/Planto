import React from "react";
import "../../Glass.css";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
function Rightimage({
  imageURL,
  productName,
  productDesription,
  rupees,
  explore,
  lock,
}) {
  return (
    <div className="container mt-5">

      <div className="glass row align-items-center">

        {/* LEFT CONTENT */}
        <div className="col-6 content-area">

          <h1 className="product-title">
            {productName}
          </h1>

          <p className="product-description">
            {productDesription}
          </p>

          <h5 className="product-price">
            {rupees}
          </h5>

          <div className="button-area">

            <a href={explore}>
              <button className="explore-btn">
                Explore
              </button>
            </a>

          <button className="lock-btn">
  <LockOutlinedIcon fontSize="small" />
</button>

          </div>

        </div>

        {/* RIGHT IMAGE */}
        <div className="col-6 text-center right-image-area">

          <img
            src={imageURL}
            alt="plant"
            className="right-plant-img"
          />

        </div>

      </div>

    </div>
  );
}

export default Rightimage;