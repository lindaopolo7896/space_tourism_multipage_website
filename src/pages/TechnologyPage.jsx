import React from "react";

import Vehicle from "../assets/technology/image-launch-vehicle-portrait.jpg";
import SpacePort from "../assets/technology/image-spaceport-portrait.jpg";
import SpaceCapsule from "../assets/technology/image-space-capsule-portrait.jpg";
import { useState } from "react";

function TechnologyPage() {
  const technology = [
    {
      position: 1,
      subtopic: "LAUNCH VEHICLE",
      description:
        "A launch vehicle or carrier rocket is a rocket-propelled vehicle used to carry a payload from Earth's surface to space, usually to Earth orbit or beyond. Our WEB-X carrier rocket is the most powerful in operation. Standing 150 metres tall, it's quite an awe-inspiring sight on the launch pad!",
      image: Vehicle,
    },

    {
      position: 2,
      subtopic: "SPACEPORT",
      description:
        "A spaceport or cosmodrome is a site for launching (or receiving) spacecraft, by analogy to the seaport for ships or airport for aircraft. Based in the famous Cape Canaveral, our spaceport is ideally situated to take advantage of the Earth’s rotation for launch.",
      image: SpacePort,
    },

    {
      position: 3,
      subtopic: "SPACE CAPSULE",
      description:
        "A space capsule is an often-crewed spacecraft that uses a blunt-body reentry capsule to reenter the Earth's atmosphere without wings. Our capsule is where you'll spend your time during the flight. It includes a space gym, cinema, and plenty of other activities to keep you entertained.",
      image: SpaceCapsule,
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const currentTech = technology[currentIndex];

  return (
    <div className="techCard">
      <div className="head">
        <h1 className="number">03</h1>
        <h2 className="tp">SPACE LAUNCH 101</h2>
      </div>
      <div className="holder">
        <div className="techHero">
          <div className="techNav">
            {technology.map((tech, index) => {
              return (
                <button
                  key={tech.position}
                  className={`techLink ${index === currentIndex ? "active" : ""}`}
                  onClick={() => setCurrentIndex(index)}
                >
                  {tech.position}
                </button>
              );
            })}
          </div>
          <div className="techHolder">
            <h2>THE TERMINOLOGY...</h2>
            <h1 className="subtopic">{currentTech.subtopic}</h1>
            <p>{currentTech.description}</p>
          </div>
        </div>
        <div className="wrapper">
          <img src={currentTech.image} alt={currentTech.subtopic} />
        </div>
      </div>
    </div>
  );
}

export default TechnologyPage;
