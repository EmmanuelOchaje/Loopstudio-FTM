import React from "react";
import Image from "next/image";
import imageInteractive from "../../images/mobile/image-interactive.jpg";

const Section = ({}) => {
  return (
    <section className="pt-18 md:pt-25 md:px-30 md:pb-25 px-8 relative">
      <Image src={imageInteractive} className="" />
      <div className="md:absolute bg-white z-10 left-[47%] bot top-[37.5%] md:p-15">
        <h2 className="text-3xl tracking-wider uppercase max-w-xs md:text-left text-center mt-8 mb-4 leading-8">
          The leader in interactive vr
        </h2>
        <p className="text-[#727272] font-bold w-xs md:w-md text-balance md:text-left text-center my-2 leading-6">
          Founded in 2011, Loopstudios has been producing world-class virtual
          reality projects for some of the best companies around the globe. Our
          award-winning creations have transformed businesses through digital
          experiences that bind to their brand.
        </p>
      </div>
    </section>
  );
};

export default Section;
