import React from "react";
import "./GymCard.css";

const GymCard = (props) => {
  return (
    <div className="card-wrapper">
      <div className="gym-card">
        <img
          src={props.image}
          className="card-img"
          alt="Workout"
        />

        <div className="card-body">
          <h2>{props.workout}</h2>
          <p>{props.description}</p>

          <button className="btn">Click me...</button>
        </div>
      </div>
    </div>
  );
};

export default GymCard;
