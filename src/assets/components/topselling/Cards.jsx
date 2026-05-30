import React from "react";
import "../../Glass.css";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
function Cards({
  imgURL,
  title,
  description,
  rupees,
}) {
  return (
    <div className="glass card-box">

      {/* IMAGE */}
      <div className="image-wrapper">
        <img
          src={imgURL}
          alt={title}
          className="card-img"
        />
      </div>

      {/* CONTENT */}
      <div className="card-body">

        <h5 className="card-title">{title}</h5>

        <p className="card-text">
          {description}
        </p>

        <div className="bottom-row">
          <h6 className="price">{rupees}</h6>

       <button className="lock-btn">
  <LockOutlinedIcon fontSize="small" />
</button>
        </div>

      </div>

    </div>
  );
}

export default Cards;