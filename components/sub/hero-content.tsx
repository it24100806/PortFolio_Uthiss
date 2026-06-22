"use client";

import { SparklesIcon } from "@heroicons/react/24/solid";
import { motion } from "framer-motion";
import Image from "next/image";

import {
  slideInFromLeft,
  slideInFromRight,
  slideInFromTop,
} from "@/lib/motion";

export const HeroContent = () => {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      className="flex flex-row items-center justify-center px-20 mt-40 w-full z-[20]"
    >
      <div className="h-full w-full flex flex-col gap-5 justify-center m-auto text-start">
        <motion.div
          variants={slideInFromTop}
          className="Welcome-box py-[8px] px-[7px] border border-[#7042f88b] opacity-[0.95] flex items-center gap-3"
        >
          <SparklesIcon className="text-[#b49bff] mr-[6px] h-5 w-5" />
          <h1 className="Welcome-text text-[13px]">Data Science</h1>
        </motion.div>

        <motion.div
          variants={slideInFromLeft(0.5)}
          className="flex flex-col gap-4 mt-6 text-4xl md:text-6xl font-semibold text-white max-w-[640px] w-auto h-auto"
        >
          <span>
            Hi, I&apos;m
            <span className="ml-2 text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">
              Thillaivasan Uthissun
            </span>
          </span>
          <span className="text-lg text-gray-300 mt-2">Second-year BSc (Hons) Information Technology — specializing in Data Science at SLIIT Northern University.</span>
        </motion.div>

        <motion.p
          variants={slideInFromLeft(0.8)}
          className="text-lg text-gray-400 my-4 max-w-[640px]"
        >
          I&apos;m seeking Software Engineering and Data Science internship
          opportunities. Passionate about data-driven solutions and innovative
          problem-solving — I build clean, maintainable applications and data
          workflows.
        </motion.p>

        <motion.div variants={slideInFromLeft(1)} className="flex gap-4">
          <a
            href="/Thillaivasan_Uthissun_CV.pdf"
            target="_blank"
            rel="noreferrer noopener"
            className="py-2 px-4 bg-gradient-to-r from-purple-600 to-cyan-500 text-white rounded-lg shadow-lg hover:opacity-90"
          >
            Download CV
          </a>

          <a
            href="mailto:thillaivasan@example.com"
            className="py-2 px-4 border border-gray-600 text-gray-100 rounded-lg hover:bg-white/5"
          >
            Contact
          </a>
        </motion.div>
      </div>

      <motion.div
        variants={slideInFromRight(0.8)}
        className="w-full h-full flex justify-center items-center"
      >
        <Image
          src="/hero-bg.svg"
          alt="work icons"
          height={650}
          width={650}
          draggable={false}
          className="select-none"
        />
      </motion.div>
    </motion.div>
  );
};
