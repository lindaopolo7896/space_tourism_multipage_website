import React from "react";
import "../pages/home.css";
import SpaceImg from "../assets/home/space.png";

function HomePage() {
  return (
    <div class="home">
      <div className="hero">
        <p className="tag-one">SO YOU WANT TO TRAVEL TO</p>
        <p className="tag-two">SPACE</p>
        <p className="tag-line">
          Let’s face it; if you want to go to space, you might as well genuinely
          go to outer space and not hover kind of on the edge of it. Well sit
          back, and relax because we’ll give you a truly out of this world
          experience!
        </p>
      </div>
      <img src={SpaceImg} alt="space image" className="spaceImg" />
    </div>
  );
}

export default HomePage;
