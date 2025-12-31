import React from "react";
import Nav from "./nav";
import Image from "next/image";
import mobileHero from "../../images/mobile/image-hero.jpg";
import desktopHero from "../../images/desktop/image-hero.jpg";

const Hero = () => {
  return (
    <section className="relative text-white px-30 md:pb-40 ">
      {/* Mobile background */}
      <div
        className="absolute inset-0 bg-cover bg-no-repeat md:hidden"
        style={{ backgroundImage: `url(${mobileHero.src})` }}
      ></div>

      {/* Desktop background */}
      <div
        className="absolute inset-0 bg-cover bg-no-repeat hidden md:block"
        style={{ backgroundImage: `url(${desktopHero.src})` }}
      ></div>

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Content */}
      <div className="relative z-10">
        <Nav />
        <h1 className="uppercase border-2 max-w-md md:max-w-xl text-5xl md:p-7 md:text-6xl mt-14 mx-3 md:mx-0 p-5">
          immersive experiences that deliver
        </h1>
      </div>
    </section>
  );
};

export default Hero;
