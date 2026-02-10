import React from "react";
import Mars from "../assets/destination/image-mars.png";
import Moon from "../assets/destination/image-moon.png";
import Europa from "../assets/destination/image-europa.png";
import Titan from "../assets/destination/image-titan.png";
import { useState } from "react";

function DestinationPage() {
  const planets = [
    {
      name: "MOON",
      description:
        "See our planet as you’ve never seen it before. A perfect relaxing trip away to help regain perspective and come back refreshed. While you’re there, take in some history by visiting the Luna 2 and Apollo 11 landing sites.",
      distance: "384,400 KM",
      time: "3 DAYS",
      image: Moon,
    },
    {
      name: "MARS",
      description:
        "Don’t forget to pack your hiking boots. You’ll need them to tackle Olympus Mons, the tallest planetary mountain in our solar system. It’s two and a half times the size of Everest!",
      distance: "225 MIL. KMM",
      time: "9 MONTHS",
      image: Mars,
    },
    {
      name: "EUROPA",
      description:
        "The smallest of the four Galilean moons orbiting Jupiter, Europa is a winter lover’s dream. With an icy surface, it’s perfect for a bit of ice skating, curling, hockey, or simple relaxation in your snug wintery cabin.",
      distance: "628 MIL. KM",
      time: "3 YEARS",
      image: Europa,
    },

    {
      name: "TITAN",
      description:
        "The only moon known to have a dense atmosphere other than Earth, Titan is a home away from home (just a few hundred degrees colder!). As a bonus, you get striking views of the Rings of Saturn.",
      distance: "1.6 BIL. KM",
      time: "7 YEARS",
      image: Titan,
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const currentPlanet = planets[currentIndex];

  return (
    <div className="destination">
      <div className="head">
        <h1 className="number">01</h1>
        <h2 className="tp">PICK YOUR DESTINATION</h2>
      </div>
      <div className="planholder">
        <div className="planetWrapper">
          <img
            src={currentPlanet.image}
            alt={currentPlanet.name}
            className="moon-img"
          />
        </div>
        <div className="planetHolder">
          <div className="planetNav">
            {planets.map((planet, index) => {
              return (
                <div
                  className={`planetName ${index === currentIndex ? "active" : ""}`}
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                >
                  {planet.name}
                </div>
              );
            })}
          </div>
          <div className="description">
            <h1 className="header">{currentPlanet.name}</h1>
            <p className="head-line">{currentPlanet.description}</p>
            <hr />
            <div className="holder">
              <div className="distance">
                <h2>AVG. DISTANCE</h2>
                <p>{currentPlanet.distance}</p>
              </div>
              <div className="distance">
                <h2>EST. TRAVEL TIME</h2>
                <p>{currentPlanet.time}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DestinationPage;
