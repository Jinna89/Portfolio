"use client";
import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import NavLink from "./navLink";
import { motion } from "framer-motion";


const  links = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Portfolio", href: "/portfolio" },
  { name: "Contact", href: "/contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);

  {/* Framer Motion Variants */}
  const topVariants = {
    closed: { rotate: 0 },
    opened: { rotate: 45, backgroundColor: "rgba(255, 255, 255)" },
  };
  const middleVariants = {
    closed: { opacity: 1 },
    opened: { opacity: 0 },
  };
  const bottomVariants = {
    closed: { rotate: 0 },
    opened: { rotate: -45, backgroundColor: "rgba(255, 255, 255)" },
  };

  const listVariants = {
  closed: { x: "100vw" },
  opened: {
    x: 0,
    transition: {
      when: "beforeChildren",
      staggerChildren: 0.2,
    },
  },
};


  const listItemVariants = {
    closed: { opacity: 0, x: -10},
    opened: { opacity: 1, x: 0 },
  }

  return (
    <div className="h-full flex items-center justify-between px-4 sm:px-8 md:px-12 lg:px-20 xl:px-48">
      <div className="hidden md:flex gap-4 w-1/3 text-xl">
        {links.map((link) => (
          <NavLink key={link.name} link={link} />
        ))}
      </div>
      {/* Logo */}
      <div className="md:hidden lg:flex xl:w-1/3 xl:justify-center">
        <Link href="/" className=" bg-black rounded-md p-1 font-semibold flex items-center justify-center">
        <span className="mr-1 text-white tracking-wide">Jinna</span>
        <span className="bg-white text-black w-12 h-8 flex items-center justify-center rounded">
          .dev
        </span>
      </Link>
      </div>
      {/* Social */}
      <div className="hidden md:flex md:justify-center gap-4 w-1/3">
        <Link href="https://github.com/jinna89" target="_blank">
          <Image src="/img/github.png" alt="GitHub" width={24} height={24} />
        </Link>
        <Link href="https://www.linkedin.com/in/jinna89/" target="_blank">
          <Image src="/img/linkedin.png" alt="LinkedIn" width={24} height={24} />
        </Link>
        <Link href="https://www.facebook.com/profile.php?id=61573133143759" target="_blank">
          <Image src="/img/facebook.png" alt="Facebook" width={24} height={24} />
        </Link>
        <Link href="https://www.youtube.com/@Jinna_89" target="_blank">
          <Image src="/img/youtube.png" alt="YouTube" width={24} height={24} />
        </Link>
      </div>
      {/* Responsive MENU */}
      <div className="md:hidden">
        {/* MENU button */}
        <div className="w-10 h-8 flex flex-col justify-between cursor-pointer z-50 relative" onClick={() => setOpen((prev) => !prev)}>
          <motion.div animate={open ? "opened" : "closed"} variants={topVariants} className="w-10 h-1 bg-white rounded origin-left"></motion.div>
          <motion.div animate={open ? "opened" : "closed"} variants={middleVariants} className="w-10 h-1 bg-white rounded"></motion.div>
          <motion.div animate={open ? "opened" : "closed"} variants={bottomVariants} className="w-10 h-1 bg-white rounded origin-left"></motion.div>
        </div>
      </div>
      {/* MENU List */}
      {open && (
        <motion.div variants={listVariants} initial="closed" animate={open ? "opened" : "closed"} className="absolute top-0 left-0 w-screen bg-black text-white flex flex-col items-center justify-center gap-8 h-screen z-40">
        {
          links.map((link) => (
            <motion.div variants={listItemVariants} key={link.name}>
              <a href={link.href} className=" hover:text-gray-300">
              {link.name}
            </a>
            </motion.div>
          ))
        }
      </motion.div>
      )}
    </div>
  );
};

export default Navbar;
