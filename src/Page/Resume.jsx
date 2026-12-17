import React from "react";
import {
    MdDownload,
    MdEmail,
    MdPhone,
    MdLocationOn,
    MdCode,
    MdSchool,
    MdWork,
    MdOpenInNew,
} from "react-icons/md";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";

const Resume = () => {
    const skills = [
        "HTML",
        "CSS",
        "JavaScript",
        "React.js",
        "Next.js",
        "Tailwind CSS",
        "Bootstrap",
        "Git",
        "GitHub",
        "Figma",
    ];

    const projects = [
        {
            name: "KhanaLana",
            type: "Food Delivery Website",
            description:
                "Developed a responsive food delivery platform with user-friendly interfaces and modern web technologies.",
            technologies: "React, Next.js, Tailwind CSS",
        },
        {
            name: "FayVoro",
            type: "E-commerce Website",
            description:
                "Built an e-commerce interface with responsive product layouts and interactive shopping components.",
            technologies: "React, JavaScript, Tailwind CSS",
        },
        {
            name: "RankForge",
            type: "Educational Website",
            description:
                "Created an educational platform interface focused on clean layouts and a better learning experience.",
            technologies: "React, CSS, JavaScript",
        },
    ];

    return (
        <main className="min-h-screen w-full bg-[#0F2745] text-white px-4 sm:px-6 lg:px-10 py-12">
            <div className="max-w-5xl mx-auto">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-5 mb-10">
                    <div>
                        <span className="text-cyan-400 text-sm tracking-widest">
                            MY CAREER PROFILE
                        </span>

                        <h1 className="text-4xl sm:text-5xl font-bold mt-3">
                            My <span className="text-cyan-400">Resume.</span>
                        </h1>

                        <p className="text-slate-300 mt-3">
                            My education, skills and development journey.
                        </p>
                    </div>

                    <a
                        href="../src/assets/Resume.pdf"
                        download="Vivek-Shrivas-Resume.pdf"
                        className="flex items-center gap-2 px-5 py-3 rounded-xl
                        bg-linear-to-r from-blue-500 to-cyan-500
                        font-semibold text-white no-underline
                        hover:-translate-y-1 hover:shadow-[0_0_25px_rgba(6,182,212,0.5)]
                        transition-all duration-300"
                    >
                        <MdDownload className="text-xl" />
                        Download PDF
                    </a>
                </div>

                <div className="bg-white text-slate-800 rounded-2xl overflow-hidden shadow-2xl">
                    <div className="bg-[#1B365D] text-white p-6 sm:p-10">
                        <h2 className="text-3xl sm:text-4xl font-bold">
                            Vivek Shrivas
                        </h2>

                        <p className="text-cyan-400 text-lg sm:text-xl mt-2">
                            Frontend Developer & Web Designer
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-7 text-sm text-slate-200">
                            <p className="flex items-center gap-2">
                                <MdEmail className="text-cyan-400 text-lg" />
                                Your Email Address
                            </p>

                            <p className="flex items-center gap-2">
                                <MdPhone className="text-cyan-400 text-lg" />
                                Your Phone Number
                            </p>

                            <p className="flex items-center gap-2">
                                <MdLocationOn className="text-cyan-400 text-lg" />
                                Gwalior, Madhya Pradesh
                            </p>

                            <p className="flex items-center gap-2">
                                <FaGithub className="text-cyan-400 text-lg" />
                                GitHub Profile
                            </p>

                            <p className="flex items-center gap-2">
                                <FaLinkedinIn className="text-cyan-400 text-lg" />
                                LinkedIn Profile
                            </p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-[1.5fr_1fr]">
                        <div className="p-6 sm:p-9 space-y-9">
                            <section>
                                <h3 className="text-xl font-bold flex items-center gap-2 mb-4">
                                    <MdWork className="text-blue-600 text-2xl" />
                                    Professional Summary
                                </h3>

                                <p className="text-slate-600 leading-7">
                                    Frontend Developer and Web Designer with
                                    knowledge of HTML, CSS, JavaScript, React.js
                                    and Next.js. Passionate about building
                                    responsive, user-friendly websites and
                                    creating clean, modern interfaces.
                                    Interested in learning new technologies and
                                    solving real-world development problems.
                                </p>
                            </section>

                            <section>
                                <h3 className="text-xl font-bold flex items-center gap-2 mb-5">
                                    <MdCode className="text-blue-600 text-2xl" />
                                    Projects
                                </h3>

                                <div className="space-y-6">
                                    {projects.map((project, index) => (
                                        <div
                                            key={index}
                                            className="border-l-2 border-cyan-500 pl-5"
                                        >
                                            <h4 className="font-bold text-lg">
                                                {project.name}
                                            </h4>

                                            <p className="text-blue-600 text-sm font-medium mt-1">
                                                {project.type}
                                            </p>

                                            <p className="text-slate-600 text-sm leading-6 mt-2">
                                                {project.description}
                                            </p>

                                            <p className="text-slate-500 text-xs mt-2">
                                                {project.technologies}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </section>

                            <section>
                                <h3 className="text-xl font-bold flex items-center gap-2 mb-5">
                                    <MdSchool className="text-blue-600 text-2xl" />
                                    Education
                                </h3>

                                <div className="space-y-5">
                                    <div>
                                        <h4 className="font-bold">
                                            Bachelor of Technology (B.Tech)
                                        </h4>
                                        <p className="text-slate-600 text-sm mt-1">
                                            Vikrant Institute of Technology and
                                            Management
                                        </p>
                                        <p className="text-slate-500 text-sm">
                                            2019 – 2023 | CGPA: 7.56
                                        </p>
                                    </div>

                                    <div>
                                        <h4 className="font-bold">
                                            Higher Secondary (12th)
                                        </h4>
                                        <p className="text-slate-600 text-sm mt-1">
                                            Navyug Children Higher Secondary
                                            School | 2019
                                        </p>
                                    </div>

                                    <div>
                                        <h4 className="font-bold">
                                            High School (10th)
                                        </h4>
                                        <p className="text-slate-600 text-sm mt-1">
                                            Navyug Children Higher Secondary
                                            School | 2017
                                        </p>
                                    </div>
                                </div>
                            </section>
                        </div>

                        <aside className="bg-slate-50 p-6 sm:p-9 space-y-9">
                            <section>
                                <h3 className="text-xl font-bold mb-5">
                                    Technical Skills
                                </h3>

                                <div className="flex flex-wrap gap-2">
                                    {skills.map((skill) => (
                                        <span
                                            key={skill}
                                            className="px-3 py-2 rounded-lg bg-blue-100 text-blue-800 text-sm font-medium"
                                        >
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </section>

                            <section>
                                <h3 className="text-xl font-bold mb-4">
                                    Tools
                                </h3>

                                <ul className="space-y-3 text-slate-600 text-sm">
                                    <li>VS Code</li>
                                    <li>Git & GitHub</li>
                                    <li>Figma</li>
                                    <li>Chrome DevTools</li>
                                </ul>
                            </section>

                            <section>
                                <h3 className="text-xl font-bold mb-4">
                                    Career Objective
                                </h3>

                                <p className="text-sm text-slate-600 leading-7">
                                    To contribute to a collaborative team, build
                                    meaningful web experiences and continuously
                                    grow as a frontend developer.
                                </p>
                            </section>
                        </aside>
                    </div>
                </div>

                <div className="flex justify-center mt-10">
                    <a
                        href="../src/assets/Resume.pdf"
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-2 text-cyan-400 hover:text-white transition"
                    >
                        View PDF in New Tab <MdOpenInNew />
                    </a>
                </div>
            </div>
        </main>
    );
};

export default Resume;
