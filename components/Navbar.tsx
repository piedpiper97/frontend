"use client";

import React, { useState } from "react";
import Image from "next/image";
import { assets } from "@/assets/assets";

const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#society", label: "Society" },
  { href: "#politics", label: "Politics" },
  { href: "#culture", label: "Sports & Pop Culture" },
  { href: "#Science", label: "Science & Nature" },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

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
          {navLinks.map((link) => (
            <li key={link.href} className="font-title">
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>

        <div className="hidden md:flex items-center gap-3">
          <a href="#suggestion" className="font-title flex items-center gap-2">
            Make suggestion
            <Image src={assets.add} alt="plus sign" className="w-4"></Image>
          </a>
        </div>

        {/* Menu / close toggle: both icons are stacked and cross-fade with a rotation */}
        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          className="md:hidden relative w-12 h-12 cursor-pointer"
        >
          <Image
            src={assets.menu_white}
            alt=""
            className={`absolute inset-0 w-full h-full px-3 object-contain transition-all duration-300 ease-in-out ${
              menuOpen ? "opacity-0 rotate-90 scale-75" : "opacity-100 rotate-0 scale-100"
            }`}
          />
          <Image
            src={assets.close_white}
            alt=""
            className={`absolute inset-0 w-full h-full px-3 object-contain transition-all duration-300 ease-in-out ${
              menuOpen ? "opacity-100 rotate-0 scale-100" : "opacity-0 -rotate-90 scale-75"
            }`}
          />
        </button>
      </nav>

      {/* Vertical menu: grid-rows 0fr -> 1fr animates the height smoothly */}
      <div
        id="mobile-menu"
        className={`md:hidden grid bg-black transition-all duration-300 ease-in-out ${
          menuOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <ul className="flex flex-col gap-5 px-6 py-5">
            {navLinks.map((link) => (
              <li key={link.href} className="font-title">
                <a href={link.href} onClick={closeMenu}>
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#suggestion"
                onClick={closeMenu}
                className="font-title flex items-center gap-2"
              >
                Make suggestion
                <Image src={assets.add} alt="plus sign" className="w-4" />
              </a>
            </li>
          </ul>
        </div>
      </div>
    </>
  );
};

export default Navbar;
