"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";

const items = [
  {
    id: 1,
    color: "from-red-300 to-blue-300",
    title: "News Portal Website",
    desc: "This News Portal project is a full-stack web application built with Next.js, Prisma, MySQL, and Bootstrap. It offers a dynamic navigation system, categorized news management, JWT authentication, OTP recovery, profile updates, and interactive comments.",
    img: "/img/NextJs News Portal.png",
    link: "https://github.com/Jinna89/News-Portal",
  },
  {
    id: 2,
    color: "from-blue-300 to-violet-300",
    title: "Furniture Website",
    desc: "Furniture website built with React.js and Tailwind CSS featuring modern UI, responsive layout, and optimized performance for online shopping experience.",
    img: "/img/Furniture website Jinna 89.png",
    link: "https://panto-furniture-landing-page-three.vercel.app/",
  },
  {
    id: 3,
    color: "from-violet-300 to-purple-300",
    title: "Word Game",
    desc: "Shiritori word game built using Next.js and Tailwind CSS to test vocabulary skills in a fun and interactive way.",
    img: "/img/Word Game.png",
    link: "https://word-game-peach.vercel.app/",
  },
  {
    id: 4,
    color: "from-purple-300 to-red-200",
    title: "Next.js Project",
    desc: "A modern corporate website template built with Next.js and Tailwind CSS featuring smooth animations and responsive layout.",
    img: "/img/Nextjs Project.png",
    link: "https://lama.dev",
  },
  {
    id: 5,
    color: "from-red-200 to-red-300",
    title: "Task Manager App",
    desc: "Full-stack task management app built with MERN stack featuring authentication, CRUD operations, dashboard, and secure APIs.",
    img: "/img/task jinna.jpg",
    link: "https://task-manager-mocha-gamma.vercel.app/",
  },
];

const PortfolioPage = () => {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({ target: ref });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-80%"]);

  return (
    <motion.div
      className="h-full"
      initial={{ y: "-200vh" }}
      animate={{ y: "0%" }}
      transition={{ duration: 1 }}
    >
      {/* Horizontal Scroll Section */}
      <div className="h-[600vh] relative" ref={ref}>
        <div className="w-screen h-[calc(100vh-6rem)] flex items-center justify-center text-8xl text-center">
          My Works
        </div>

        <div className="sticky top-0 flex h-screen items-center overflow-hidden">
          <motion.div style={{ x }} className="flex">
            <div className="h-screen w-screen flex items-center justify-center bg-gradient-to-r from-purple-300 to-red-300" />

            {items.map((item) => (
              <div
                key={item.id}
                className={`h-screen w-screen flex items-center justify-center bg-gradient-to-r ${item.color}`}
              >
                <div className="flex flex-col gap-8 text-white">
                  <h1 className="text-xl font-bold md:text-4xl lg:text-6xl xl:text-8xl">
                    {item.title}
                  </h1>

                  <div className="relative w-80 h-48 md:w-96 md:h-52 lg:w-[500px] lg:h-[271px] xl:w-[600px] xl:h-[326px]">
                    <Image src={item.img} alt={item.title} fill />
                  </div>

                  <p className="w-80 md:w-96 lg:w-[500px] xl:w-[600px] text-justify lg:text-lg">
                    {item.desc}
                  </p>

                  <Link href={item.link} target="_blank" className="flex justify-end">
                    <button className="p-2 md:p-4 lg:p-8 bg-white text-gray-700 font-semibold rounded">
                      See Demo
                    </button>
                  </Link>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Contact Section */}
      <div className="w-screen h-screen flex flex-col gap-16 items-center justify-center text-center">
        <h1 className="text-8xl">Do you have a project?</h1>

        <div className="relative">
          <motion.svg
            animate={{ rotate: 360 }}
            transition={{ duration: 8, ease: "linear", repeat: Infinity }}
            viewBox="0 0 300 300"
            className="w-65 h-65 md:w-[530px] md:h-[530px]"
          >
            <defs>
              <path
                id="circlePath"
                d="M 150,150 m -60,0 a 60,60 0 0,1 120,0 a 60,60 0 0,1 -120,0"
              />
            </defs>
            <text fill="#000">
              <textPath href="#circlePath" className="text-xl">
                Full Stack Developer Concept to Solution &nbsp;{" "}
              </textPath>
            </text>
          </motion.svg>

          <Link
            href="/contact"
            className="w-16 h-16 md:w-28 md:h-28 absolute inset-0 m-auto bg-black text-white rounded-full flex items-center justify-center"
          >
            Hire Me
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default PortfolioPage;
