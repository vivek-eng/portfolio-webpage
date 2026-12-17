import React, { useState } from "react";
import { FaGithub, FaExternalLinkAlt, FaArrowRight, FaTimes } from "react-icons/fa";
import { MdOutlineZoomOutMap } from "react-icons/md";

export const Project = () => {
  const projects = [
    {
      id: 1,
      name: "KhanaLana",
      category: "Food Delivery",
      description:
        "A modern food delivery platform where users can explore restaurants, browse food items, place orders, and track their deliveries through a responsive and user-friendly interface.",
      tech: [
        "Next.js",
        "React.js",
        "Tailwind CSS",
        "Node.js",
        "Express.js",
        "MongoDB",
        "Cloudinary",
      ],
      image: "../src/assets/Khanalana.png",
      live: "#",
      github: "#",
      number: "01",
    },
    {
      id: 2,
      name: "FayVoro",
      category: "Fashion E-commerce",
      description:
        "A modern fashion shopping platform featuring product browsing, interactive product cards, and responsive shopping layouts for a smooth and engaging shopping experience.",
      tech: [
        "next.js",
        "JavaScript",
        "Tailwind CSS",
        "Material UI",
        "Swiper.js",
        "Framer Motion",
        "Cloudinary",
      ],
      image: "../src/assets/fayvoro.png",
      live: "#",
      github: "#",
      number: "02",
    },
    {
      id: 3,
      name: "RankForge",
      category: "Education Platform",
      description:
        "An educational platform designed to provide an organized learning experience through a clean interface and interactive learning-related features.",
      tech: [
        "next.js",
        "JavaScript",
        "CSS3",
        "tailwindCss",
        "Geminie Studio",
        "express",
        "Node.js",
      ],
      image: "../src/assets/rankforge.png",
      live: "#",
      github: "#",
      number: "03",
    },
    {
      id: 4,
      name: "NEST ORA",
      category: "Real Estate",
      description:
        "A real estate website concept that makes property discovery easier with organized property information, clean layouts, and intuitive navigation.",
      tech: ["Next.js", "tailwindCss", "HTML5", "CSS3", "JavaScript"],
      image: "../src/assets/NESTORA.png",
      live: "#",
      github: "#",
      number: "04",
    },
    {
      id: 5,
      name: "RoyalStay",
      category: "Hotel Booking Website",
      description:
        "A modern hotel website designed to help users explore available rooms, discover hotel facilities, and find suitable accommodation through a clean, responsive, and user-friendly interface.",
      tech: ["React.js", "JavaScript", "React Router", "Tailwind CSS", "CSS3"],
      image: "../src/assets/royalstay.png",
      live: "#",
      github: "#",
      number: "05",
    },
    {
      id: 6,
      name: "Zy-Mart",
      category: "E-commerce",
      description:
        "A modern e-commerce platform designed to provide a smooth online shopping experience with product browsing, user authentication, and organized shopping features.",
      tech: [
        "React.js",
        "JavaScript",
        "Tailwind CSS",
        "Node.js",
        "Express.js",
        "MongoDB",
      ],
      image: "../src/assets/zymart.png",
      live: "#",
      github: "#",
      number: "06",
    },
  ];

  const [isOpen, setIsOpen] = useState(false);

  const handleOpenImage = () => {
    setIsOpen(true);
  };
  return (
    <section className="min-h-screen w-full px-4 py-20 sm:px-6 md:px-10 lg:px-14 xl:px-20 mt-10 text-white">
      <div className="mb-12">
        <h1 className="inline-flex   px-5 py-2 text-orange-400 text-sm sm:text-base">
          03 / MY PROJECTS
        </h1>

        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-6">
          Things I've <span className="text-orange-500">Built</span>
        </h2>

        <p className="text-gray-400 max-w-2xl mt-4 leading-relaxed">
          Here are some of my recent projects. Each project represents my
          learning, creativity, and passion for building modern web experiences.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
        {projects.map((item) => (
          <div
            key={item.id}
            className="group rounded-2xl flex-col flex justify-between overflow-hidden border border-white/10 bg-white/10  backdrop-blur-xl transition duration-300 hover:-translate-y-2 hover:border-orange-500/40 hover:shadow-[0_10px_35px_rgba(249,115,22,0.12)]"
          >
            <div className="relative h-56 sm:h-64 overflow-hidden bg-slate-800">
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover transition duration-500 group-hover:scale-105"
              />
              <span
                className="absolute top-3 right-5 text-orange-500 bg-white rounded-full p-2"
                onClick={() => setIsOpen(item.image)}
              >
                <MdOutlineZoomOutMap className="text-2xl   font-bold" />
              </span>

              <span className="absolute top-4 left-4 rounded-full bg-black/60 backdrop-blur-md px-4 py-2 text-xs text-orange-400 border border-white/10">
                {item.category}
              </span>

              <span className="absolute bottom-3 right-5 text-4xl font-bold text-orange-500/90">
                {item.number}
              </span>
            </div>

            <div className="p-5 sm:p-7">
              <h3 className="text-2xl font-bold group-hover:text-orange-400 transition">
                {item.name}
              </h3>

              <p className="text-gray-400 text-sm sm:text-base leading-relaxed mt-3">
                {item.description}
              </p>

              <div className="flex flex-wrap gap-2 mt-5">
                {item.tech.map((technology) => (
                  <span
                    key={technology}
                    className="text-xs px-3 py-2 rounded-lg bg-white/30 hover:bg-white/90 backdrop-blur-xl border border-white/10 text-gray-900"
                  >
                    {technology}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-4 mt-7 pt-5 border-t border-white/10">
                

                <a
                  href={item.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 text-sm font-semibold text-gray-300 hover:text-white transition"
                >
                  <FaGithub size={16} /> Source Code
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-16 text-center">
        <h2 className="text-2xl sm:text-3xl font-bold">
          Have an idea? Let's build it together.
        </h2>

        <a
          href="/#contact"
          className="inline-flex items-center gap-3 mt-6 px-7 py-3 rounded-xl bg-orange-500 text-white font-semibold hover:bg-orange-600 transition"
        >
          Contact Me <FaArrowRight />
        </a>
      </div>
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4"
        >
          <button
            onClick={() => setIsOpen(false)}
            className="absolute top-6 right-6 text-white hover:text-orange-500 transition"
          >
            <FaTimes size={28} />
          </button>

          <img
            src={isOpen}
            alt="Project Preview"
            onClick={(e) => e.stopPropagation()}
            className="max-w-full max-h-[85vh] object-contain rounded-xl shadow-2xl"
          />
        </div>
      )}
    </section>
  );
};
