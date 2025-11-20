import React from "react";
import GymCard from "../../card/GymCard";
import "./Home.css";

const Home = () => {
  return (
    <div className="card">
      <GymCard
        image="https://www.shutterstock.com/image-photo/bodybuilder-pumping-his-biceps-dumbbell-600nw-2471712207.jpg"
        workout="Bicep Workout"
        description="Build strong and defined biceps with our targeted workout routines."
      />
      <GymCard
        image="https://www.shutterstock.com/image-photo/muscular-man-working-out-gym-260nw-464724602.jpg"
        workout="Tricep Workout"
        description="Build strong and defined triceps with our targeted workout routines."
      />
      <GymCard
        image="https://media.istockphoto.com/id/924491214/photo/muscular-man-working-out-in-gym-strong-male-torso-abs.jpg?s=612x612&w=0&k=20&c=LhJqc4tDLeUu6vNSGKuXoZTJFV9fTwCbytqvI7y1hxk="
        workout="Chest Workout"
        description="Build strong and defined chest with our targeted workout routines."
      />
      <GymCard
        image="https://media.istockphoto.com/id/610576810/photo/athlete-muscular-fitness-male-model-pulling-up-on-horizontal-bar.jpg?s=612x612&w=0&k=20&c=k01ldxDTJQK88DwlBpp4T8tEB0XSBHdhcervDUvJvjU="
        workout="Back Workout"
        description="Build strong and defined biceps with our targeted workout routines."
      />
      <GymCard
        image="https://t4.ftcdn.net/jpg/01/12/47/47/360_F_112474747_UqsBO9ZA1Dx7lAYzko9ZrjuseskkNiei.jpg"
        workout="Shoulder Workout"
        description="Build strong and defined shoulders with our targeted workout routines."
      />
      <GymCard
        image="https://cdn.shopify.com/s/files/1/0471/3332/7519/files/leg-workouts-for-men-7-best-workouts-for-quads-glutes-hams-v2-2.jpg?v=1729636016"
        workout="Legs Workout"
        description="Build strong and defined legs with our targeted workout routines."
      />
    </div>
  );
};

export default Home;
