import React from "react";
import Image from "next/image";
import deepEarthm from "../../images/mobile/image-deep-earth.jpg";
import nightArcadem from "../../images/mobile/image-night-arcade.jpg";
import soccerTeamm from "../../images/mobile/image-soccer-team.jpg";
import theGridm from "../../images/mobile/image-grid.jpg";
import fromAbovem from "../../images/mobile/image-from-above.jpg";
import pocketBorealism from "../../images/mobile/image-pocket-borealis.jpg";
import theCuriousitym from "../../images/mobile/image-curiosity.jpg";
import fisheyem from "../../images/mobile/image-fisheye.jpg";
import deepEarth from "../../images/desktop/image-deep-earth.jpg";
import nightArcade from "../../images/desktop/image-night-arcade.jpg";
import soccerTeam from "../../images/desktop/image-soccer-team.jpg";
import theGrid from "../../images/desktop/image-grid.jpg";
import fromAbove from "../../images/desktop/image-from-above.jpg";
import pocketBorealis from "../../images/desktop/image-pocket-borealis.jpg";
import theCuriousity from "../../images/desktop/image-curiosity.jpg";
import fisheye from "../../images/desktop/image-fisheye.jpg";

const creation = [
  {
    mobile: deepEarthm,
    desktop: deepEarth,
    text: "deep earth",
  },
  {
    mobile: nightArcadem,
    desktop: nightArcade,
    text: "night arcade",
  },
  {
    mobile: soccerTeamm,
    desktop: soccerTeam,
    text: "soccer team vr",
  },
  {
    mobile: theGridm,
    desktop: theGrid,
    text: "the grid",
  },
  {
    mobile: fromAbovem,
    desktop: fromAbove,
    text: "from above vr",
  },
  {
    mobile: pocketBorealism,
    desktop: pocketBorealis,
    text: "pocket borealis",
  },
  {
    mobile: theCuriousitym,
    desktop: theCuriousity,
    text: "the curiousity",
  },
  {
    mobile: fisheyem,
    desktop: fisheye,
    text: "make it fisheye",
  },
];

const Creation = ({}) => {
  return (
    <div className="px-8 pb-18">
      <div className="flex w-full items-center max-w-6xl mx-auto px-4 mb-6 justify-center md:justify-between">
        <h2 className="text-3xl tracking-wider uppercase my-8 text-center">
          our creations
        </h2>
        <button className="p-3 px-8 py-2 h-fit font-extrabold hidden md:block font-alata tracking-[.3rem] border-black border-2 text-xs text-black uppercase">
          see all
        </button>
      </div>
      <div className="flex flex-col max-w-6xl  mx-auto justify-center md:flex-row flex-wrap gap-4 md:gap-8">
        {creation.map((item, index) => (
          <div className="relative " key={index}>
            {
              <>
                <Image src={item.mobile} className="md:hidden" />
                <Image
                  src={item.desktop}
                  className="hidden md:block max-w-xs"
                />
              </>
            }

            <div className="absolute inset-0 bg-linear-to-r md:bg-linear-to-t from-black/60 md:from-black/80 to-transparent">
              <h2 className="text-white text-3xl w-41.5 mt-8 md:mt-88 ml-5 md:ml-8 uppercase">
                {item.text}
              </h2>
            </div>
          </div>
        ))}
      </div>
      <div className="flex md:hidden justify-center">
        <button className="p-3 px-10 font-extrabold font-alata tracking-[.3rem] border-black border-2 mt-5 mx-auto text-black uppercase">
          see all
        </button>{" "}
      </div>
    </div>
  );
};

export default Creation;
