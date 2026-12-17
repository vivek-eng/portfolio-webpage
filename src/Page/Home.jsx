import React from "react";
import Hero from "../Components/Hero/Hero";
import { About_sec } from "../Components/About_sec/About_sec";
import { Skill } from "../Components/Skill/Skill";
import { Project } from "../Components/Projects/Project";

const Home = () => {
  return (
    <>
      <section className="">
        <Hero />
      </section>

      <section className="">
      
        <About_sec />
      </section>

      <section>
        <Skill/>
      </section>

      <section>
        <Project/>
      </section>
    </>
  );
};

export default Home;
