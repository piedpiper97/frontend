import React from "react";
import Image from "next/image";
import { assets } from "@/assets/assets";

const Navbar = () => {
  return (
    <>
      <nav className="w-full z-50 flex items-center justify-between bg-black">
        <a href="#home">
          <Image
            src={assets.logo}
            alt=""
            className="w-24 cursor-pointer mr-14"
          />
        </a>

        <ul className="hidden md:flex items-center justify-between gap-7">
          <li className="font-title">
            <a href="#home">Home</a>
          </li>
          <li className="font-title">
            <a href="#society">Society</a>
          </li>
          <li className="font-title">
            <a href="#politics">Politics</a>
          </li>
          <li className="font-title">
            <a href="#culture"> Sports & Pop Culture</a>
          </li>
          <li className="font-title">
            <a href="#Science">Science & Nature</a>
          </li>
        </ul>

        <div className="hidden md:flex items-center gap-3">
          <a href="#suggestion" className="font-title flex items-center gap-2">
            Make suggestion
            <Image src={assets.add} alt="plus sign" className="w-4"></Image>
          </a>
        </div>

        <Image
          src={assets.menu_white}
          alt="menu icon"
          className="md:hidden w-12 px-3"
        ></Image>
      </nav>
    </>
  );
};

export default Navbar;
