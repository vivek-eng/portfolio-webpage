import React from "react";
import { FcBullish, FcMindMap } from "react-icons/fc";
import { GrMandriva } from "react-icons/gr";
import { TiInfinityOutline } from "react-icons/ti";

export const About_sec = () => {
    const stats = [
        {
            id: "01",
            value: "05+",
            label: "Projects built",
            icon: <FcBullish className="text-3xl sm:text-4xl" />,
        },
        {
            id: "02",
            value: "2+",
            label: "Years learning",
            icon: <FcMindMap className="text-3xl sm:text-4xl" />,
        },
        {
            id: "03",
            value: "05+",
            label: "Technologies",
            icon: <GrMandriva className="text-3xl sm:text-4xl text-blue-500" />,
        },
        {
            id: "04",
            value: "∞",
            label: "Things to learn",
            icon: (
                <TiInfinityOutline className="text-3xl sm:text-4xl text-red-500" />
            ),
        },
    ];

    return (
        <section className="w-full min-h-screen px-4 py-10 sm:px-6 md:px-10 lg:px-14 xl:px-20">
            <span className="inline-flex items-center rounded-full px-4 py-2 mb-6 text-orange-500 text-sm sm:text-base md:text-lg">
                01 / My Story
            </span>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
                <div className="w-full">
                    <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-6xl xl:text-7xl font-semibold leading-tight">
                        I started with one question:
                        <span className="block text-orange-500 font-bold my-story">
                            “How was this website made?”
                        </span>
                    </h1>
                </div>

                {/* Right Content */}
                <div className="w-full flex flex-col gap-5 sm:gap-7 lg:pt-3">
                    <p className="text-base sm:text-lg md:text-xl lg:text-2xl leading-relaxed text-white">
                        That question led me to HTML and CSS, then JavaScript,
                        and now React. I'm still early in my journey, but I love
                        the feeling of solving a bug and seeing an idea finally
                        work.
                    </p>

                    <p className="text-base sm:text-lg md:text-xl lg:text-2xl leading-relaxed text-white">
                        My goal is to keep learning, build real projects, and
                        join a friendly team where I can grow into a strong
                        frontend developer.
                    </p>
                </div>
            </div>

            <div className="w-full mt-14 sm:mt-16 lg:mt-20">
                <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold mb-6 sm:mb-8">
                    My Journey in Numbers
                </h2>

                <div className="grid grid-cols-1 min-[480px]:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
                    {stats.map((item) => (
                        <div
                            key={item.id}
                            className="
                                group min-h-42.5 sm:min-h-47.5
                                p-5 sm:p-6 rounded-2xl
                                bg-white/40 backdrop-blur-2xl
                                border border-white/90 
                                 shadow-[0_8px_25px_rgba(59,130,246,0.5)]
                                 hover:bg-white/90
                                hover:border-cyan-400
                                hover:-translate-y-2
                                hover:shadow-[0_0_25px_rgba(59,130,246,0.5),0_0_40px_rgba(6,182,212,0.4)]
                                transition-all duration-300 ease-out
                            "
                        >
                            <div className="absolute top-0 left-0 w-full h-8 z-20 pointer-events-none">
                                <div className="snow-border"></div>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-xs sm:text-sm tracking-widest text-orange-500">
                                    {item.id} / 04
                                </span>

                                <span className="group-hover:scale-110 transition-transform duration-300">
                                    {item.icon}
                                </span>
                            </div>

                            <h3 className="text-4xl sm:text-5xl font-bold mt-5 bg-linear-to-r from-blue-500 to-cyan-500 bg-clip-text text-transparent">
                                {item.value}
                            </h3>

                            <p className="text-sm sm:text-base text-gray-900 mt-2 ">
                                {item.label}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
