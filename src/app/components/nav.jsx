import Image from "next/image";
import React from "react";
import logo from "../../images/logo.svg";
import Link from "next/link";

const Nav = (props) => {
  return (
    <div className="flex justify-between items-center z-10 py-10 md:px-0 px-5">
      <Image src={logo} className="w-40" alt="" />
      <div className="md:flex flex-col hidden md:flex-row my-2 gap-4">
        {["about", "careers", "events", "products", "support"].map(
          (item, index) => (
            <Link
              href={""}
              className="capitalize font-bold text-center"
              key={index}
            >
              {item}
            </Link>
          )
        )}
      </div>
      <div className="flex flex-col md:hidden gap-1">
        <div className="w-6 border-white border"></div>
        <div className="w-6 border-white border"></div>
        <div className="w-6 border-white border"></div>
      </div>
    </div>
  );
};

export default Nav;
