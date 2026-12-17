import React from "react";
import { DiMaterializecss } from "react-icons/di";
import {
    FaAws,
    FaBootstrap,
    FaGitAlt,
    FaPython,
    FaReact,
} from "react-icons/fa";
import { IoLogoJavascript } from "react-icons/io";
import { RiTailwindCssFill } from "react-icons/ri";
import { SiExpress, SiMongodb, SiNextdotjs, SiPostman } from "react-icons/si";
import { TbApi, TbFileTypeCss } from "react-icons/tb";
import { TiHtml5 } from "react-icons/ti";

export const Skill = () => {
    const skills = [
        { id: "01", skill: "HTML", icon: <TiHtml5 /> },
        { id: "02", skill: "CSS", icon: <TbFileTypeCss /> },
        { id: "03", skill: "JavaScript", icon: <IoLogoJavascript /> },
        { id: "04", skill: "Bootstrap", icon: <FaBootstrap /> },
        { id: "05", skill: "React.js", icon: <FaReact /> },
        { id: "06", skill: "Next.js", icon: <SiNextdotjs /> },
        { id: "07", skill: "Tailwind CSS", icon: <RiTailwindCssFill /> },
        { id: "08", skill: "Material UI", icon: <DiMaterializecss /> },
        { id: "09", skill: "REST API", icon: <TbApi /> },
        { id: "10", skill: "Express", icon: <SiExpress /> },
        { id: "11", skill: "MongoDB", icon: <SiMongodb /> },
        { id: "12", skill: "Postman", icon: <SiPostman /> },
        { id: "13", skill: "Git", icon: <FaGitAlt /> },
        { id: "14", skill: "AWS", icon: <FaAws /> },
        { id: "15", skill: "Python", icon: <FaPython /> },
    ];

    return (
        <section className="min-h-screen w-full px-4 py-10 sm:px-6 md:px-10 lg:px-14 xl:px-20 mt-10">
            <h1 className="inline-flex items-center rounded-full px-4 py-2 mb-6 text-orange-500 text-sm sm:text-base md:text-lg">
                02 / MY SKILLS
            </h1>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5 mt-6">
                {skills.map((item) => (
                    <div
                        key={item.id}
                        className="
                            group min-h-37.5 sm:min-h-45
                            p-5 sm:p-6 rounded-2xl
                            flex flex-col items-center justify-center gap-4
                            bg-white/70 backdrop-blur-xl
                            border border-white/60
                            shadow-[0_5px_20px_rgba(59,130,246,0.1)]
                            hover:bg-white/90
                            hover:border-cyan-400
                            hover:-translate-y-2
                            hover:shadow-[0_0_25px_rgba(59,130,246,0.4),0_0_35px_rgba(6,182,212,0.3)]
                            transition-all duration-300
                        "
                    >
                        <div className="absolute top-0 left-0 w-full h-8 z-20 pointer-events-none">
          <div className="snow-border"></div>
        </div>
                        <span className="text-4xl sm:text-5xl text-blue-500 group-hover:text-orange-500 transition-colors duration-300">
                            {item.icon}
                        </span>

                        <h2 className="text-lg sm:text-base font-semibold text-slate-600 text-center">
                            {item.skill}
                        </h2>

                        <span className="text-sm text-orange-500 tracking-widest">
                            {item.id} / 15
                        </span>
                    </div>
                ))}
            </div>
        </section>
    );
};
