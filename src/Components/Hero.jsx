import React from "react";

const Hero = () => {
  return (
    <section className="hero">
      <div className="container">
        <div className="row hero-row">
          <div className="card-image">
            <img
              src="/src/assets/images/o_1g04kl6mn107c1a6lc6btp4pfda.webp"
              alt="UCard"
            />
          </div>
          <div className="card-content">
            <div className="head">
              <h2 className="card-title">UCard</h2>
              <button className="btn-orange">More →</button>
            </div>
            <p className="card-desc">
              UCard is the ultimate product that contains a credit line &
              multi-currency debit options in one card.
            </p>
            <div className="card-features">
              <div className="feature">
                <i class="fa-regular fa-folder-open"></i>
                <p>Multi-currency single card</p>
              </div>
              <div className="feature">
                <i class="fa-solid fa-hourglass"></i>
                <p>Grace period up to 40 days</p>
              </div>
              <div className="feature">
               <i class="fa-solid fa-chart-line"></i>
                <p>Shopping up to 24 month without interest</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
