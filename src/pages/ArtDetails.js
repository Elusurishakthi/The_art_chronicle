

import React from "react";
import { useParams } from "react-router-dom";
import artData from "../data/ArtData";
import "./ArtDetails.css";

function ArtDetails() {

  const { id } = useParams();

  const art = artData.find((item) => item.id === parseInt(id));

  return (
    <div className="details-container">

      <div className="details-card">

        <img src={art.image} alt={art.name} />

        <div className="details-content">
          <h2>{art.name}</h2>

          <p>{art.description}</p>

        </div>

      </div>

    </div>
  );
}

export default ArtDetails;