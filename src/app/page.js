'use client'
import Image from "next/image";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <motion.div
      className="h-full"
      initial={{ y: "-200vh" }}
      animate={{ y: "0vh" }}
      transition={{ duration: 1 }}
    >
      <div className="mx-auto h-full flex flex-col lg:flex-row px-4 sm:px-8 md:px-12 lg:px-20 xl:px-48">
        {/* Image Section */}
        <div className="h-1/2 lg:h-full lg:w-1/2 relative">
          <Image
            src="/img/jinna.png"
            alt="Jinna"
            fill
            className="object-contain"
          />
        </div>
        {/* Text Section */}
        <div className="h-1/2 lg:h-full lg:w-1/2 flex flex-col gap-8 items-center justify-center">
          {/* Title */}
          <h1 className="text-4xl md:text-6xl font-bold">
            MERN Stack Developer who builds real-world solutions, not just code.
          </h1>
          {/* DESC */}
          <p className="md:text-xl">
            MERN Stack Developer with hands-on experience in building scalable,
            user-friendly web applications using modern JavaScript technologies.
            Passionate about problem-solving, clean code, and continuous
            learning.
          </p>
          {/* Button */}
          <div className="w-full flex gap-4">
            <button className="p-4 rounded ring ring-black bg-black text-white">
              View My Work
            </button>
            <button className="p-4 rounded ring ring-black">Contact Me</button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
