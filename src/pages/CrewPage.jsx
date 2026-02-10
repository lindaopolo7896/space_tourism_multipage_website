import React from "react";
import Douglas from "../assets/crew/image-douglas-hurley.png";
import Mark from "../assets/crew/image-mark-shuttleworth.png";
import Victor from "../assets/crew/image-victor-glover.png";
import Ansari from "../assets/crew/image-anousheh-ansari.png";
import { useState } from "react";
import { GoDotFill } from "react-icons/go";

function CrewPage() {
  const crew = [
    {
      role: "COMMANDER",
      name: "DOUGLAS HURLEY",
      description:
        "Douglas Gerald Hurley is an American engineer, former Marine Corps pilot and former NASA astronaut. He launched into space for the third time as commander of Crew Dragon Demo-2.",
      profileImg: Douglas,
    },
    {
      role: "MISSION SPECIALIST",
      name: "MARK SHUTTLEWORTH",
      description:
        "Mark Richard Shuttleworth is the founder and CEO of Canonical, the company behind the Linux-based Ubuntu operating system. Shuttleworth became the first South African to travel to space as a space tourist.",
      profileImg: Mark,
    },
    {
      role: "PILOT",
      name: "VICTOR GLOVER",
      description:
        "Pilot on the first operational flight of the SpaceX Crew Dragon to the International Space Station. Glover is a commander in the U.S. Navy where he pilots an F/A-18.He was a crew member of Expedition 64, and served as a station systems flight engineer. ",
      profileImg: Victor,
    },
    {
      role: "FLIGHT ENGINEER",
      name: "ANOUSHEH ANSARI",
      description:
        "Anousheh Ansari is an Iranian American engineer and co-founder of Prodea Systems. Ansari was the fourth self-funded space tourist, the first self-funded woman to fly to the ISS, and the first Iranian in space. ",
      profileImg: Ansari,
    },
  ];

  const [currentIndex, setIndex] = useState(0);

  const currentCrew = crew[currentIndex];

  return (
    <div className="crewCard">
      <div className="head">
        <h1 className="number">03</h1>
        <h2 className="tp">SPACE LAUNCH 101</h2>
      </div>
      <div className="holder">
        <div className="crewDetails">
          <div className="details">
            <h2 className="role">{currentCrew.role}</h2>
            <h1 className="name">{currentCrew.name}</h1>
            <p className="description">{currentCrew.description}</p>
          </div>
          <div className="carousel">
            {crew.map((_, index) => (
              <GoDotFill
                key={index}
                className={`carouselDot ${index === currentIndex ? "active" : ""}`}
                onClick={() => setIndex(index)}
              />
            ))}
          </div>
        </div>
        <div className="profileImg">
          <img src={currentCrew.profileImg} alt="profile" />
        </div>
      </div>
    </div>
  );
}

export default CrewPage;
