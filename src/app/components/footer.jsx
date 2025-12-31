import React from "react";
import Image from "next/image";
import logo from "../../images/logo.svg";
import pinterest from "../../images/icon-pinterest.svg";
import facebook from "../../images/icon-facebook.svg";
import instagram from "../../images/icon-instagram.svg";
import twitter from "../../images/icon-twitter.svg";
import Link from "next/link";

const Footer = (props) => {
  return (
    <div className="bg-black py-10 flex md:flex-row gap-7 md:gap-0 md:justify-between px-30 justify-center flex-col text-white">
      <div>
        <Image src={logo} />
        <div className="flex flex-col md:flex-row my-4 gap-3">
          {["about", "careers", "events", "products", "support"].map(
            (item, index) => (
              <Link href={""} className="capitalize text-center" key={index}>
                {item}
              </Link>
            )
          )}
        </div>
      </div>
      <div>
        <div className="flex gap-3 md:justify-end my-4">
          {[pinterest, facebook, instagram, twitter].map((img, index) => (
            <Image src={img} key={index} />
          ))}
        </div>
        <p className="text-[#696969] font-bold">
          &copy; {new Date().getFullYear()} Loopstudios. All rights reserved.
        </p>
      </div>
    </div>
  );
};

export default Footer;
