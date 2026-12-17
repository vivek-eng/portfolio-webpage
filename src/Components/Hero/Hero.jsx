import React from "react";
import { GoDotFill } from "react-icons/go";
import { FaArrowRight, FaDownload, FaCode } from "react-icons/fa";

const Hero = () => {
  return (
    <section className="hero min-h-screen flex items-center overflow-hidden text-white px-4 py-20 md:px-8">
      <div className="hero-section relative w-full max-w-8xl min-h-150 mx-auto rounded-3xl p-6 md:p-12 lg:p-16 flex flex-col lg:flex-row items-center gap-12">
        <div className="absolute top-0 left-0 w-full h-8 z-20 pointer-events-none">
          <div className="snow-border"></div>
        </div>
        <div className="hero-left w-full lg:w-[65%] relative z-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-green-400/30 bg-green-400/10 backdrop-blur-xl px-4 py-2 mb-8">
            <GoDotFill className="text-green-400 text-lg glow-text" />
            <span className="text-sm text-green-300">
              Available for opportunities
            </span>
          </div>

          <div className="hero-heading flex flex-col">
            <p className="text-blue-300 tracking-[5px] uppercase text-sm mb-4">
              Hello, I'm
            </p>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
              Frontend Developer
            </h1>

            <div className="overflow-visible pt-3 pb-5">
              <span className="font-type block text-7xl leading-[1.4] pb-2 font-bold bg-linear-to-r from-blue-200 via-cyan-500 to-blue-500 bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(96,165,250,0.4)]">
                Vivek Shrivas
              </span>
            </div>
          </div>

          <p className="text-gray-300 text-base md:text-lg leading-relaxed max-w-2xl mt-8">
            I design and develop modern, responsive and user-friendly websites
            with clean code and beautiful interfaces. Turning creative ideas
            into meaningful digital experiences.
          </p>

          <div className="flex flex-wrap gap-4 mt-10">
            <a
              href="#contact"
              className="flex items-center gap-3 px-7 py-4 rounded-xl bg-linear-to-r from-blue-500 to-cyan-500 hover:scale-105 transition duration-300 font-semibold shadow-lg shadow-blue-500/20"
            >
              Hire Me <FaArrowRight />
            </a>

            <a
              href="../src/assets/Resume.pdf"
              download
              className="flex items-center gap-3 px-7 py-4 rounded-xl border border-white/20 bg-white/5 hover:bg-white/10 backdrop-blur-lg transition duration-300"
            >
              Download CV <FaDownload />
            </a>
          </div>
        </div>

        <div className="hero-right w-full lg:w-[35%] flex items-center justify-center ">
          <div className="relative w-74 h-74 sm:w-90 sm:h-90 bg-orange-500 rounded-full  shadow-cyan-500 flex items-center justify-center border border-blue-300/30  backdrop-blur-xl shadow-[0_0_80px_rgba(59,130,246,0.2)]">
            
            <div className="absolute inset-4 rounded-full border border-cyan-300/30 animate-pulse shadow-[0_0_80px_rgba(59,130,246,0.2)] shadow-cyan-500" />

            <div className="text-center bg-blue-300/60 w-[90%] h-[90%] min-w-[90%]  rounded-full">
              <img
                src="./src/assets/avatar.png"
                alt="Profile"
                className="w-full h-full object-fill rounded-[100%] bg-blue-500/30"
              />
            </div>
            

            <div className="absolute -top-1 -right-3 px-4 py-2 rounded-xl border border-white/20 bg-white/10 backdrop-blur-xl text-sm">
              React.js
            </div>

            <div className="absolute bottom-1 -left-3 px-4 py-2 rounded-xl border border-white/20 bg-white/10 backdrop-blur-xl text-sm">
              UI / UX
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
