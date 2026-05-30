import React from 'react'
import plant1 from "../images/plant1.png";
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';

function Best() {
  return (
 <div className="container-fluid p-5 best-section">

  <div className="heading-wrapper mb-5">
    <button className="common-btn">
      Best Plants
    </button>
  </div>

  <div className="best-wrapper">

    <div className="row align-items-center best-card">

      <div className="col-12 col-md-6 d-flex justify-content-center align-items-center best-image-container">
        <img
          src={plant1}
          alt="plant"
          className="best-image"
        />
      </div>

      <div className="col-12 col-md-6">

        <h2>
          We Have Small And Best O2 Plants Collection’s
        </h2>

        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        </p>

        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        </p>

        <div className="best-controls">
       <button className="btn btn-outline-light">
  Explore
</button>
          <p className="best-count">
            01/04
          </p>
        </div>

      </div>

    </div>

    <div className="best-dots">
      <MoreHorizIcon />
    </div>

  </div>

</div>
  );
}

export default Best;