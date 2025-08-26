import React from "react";
import "../assets/scss/index.scss";

const Card = ({ card }) => {
  return (
    <div className="card-item">
      <img src={card.image} alt={card.title} />
      <div className="content">
        <h3>{card.title}</h3>
        <p>{card.description}</p>
        <button><a href="">More →</a></button>
      </div>
    </div>
  );
};

export default Card;
