import React from "react";
import Card from "./Card";
import cardsData from "../db/data";
import "../assets/scss/index.scss";

const Cards = () => {
return (
    <div className="cardBoxes">
      <h2>Premium Kartlar</h2>
      <div className="cards-grid">
        {cardsData.map((card) => (
          <Card key={card.id} card={card} />
        ))}
      </div>
    </div>
  );
};

export default Cards;
