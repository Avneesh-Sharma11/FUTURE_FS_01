import Navnar from "./Component/Navbar"
import React from "react";
import { motion } from "framer-motion";
import HomeSection from "./Component/Home";
import Projects from "./Component/Projects";
import Skills from "./Component/Skills";
import Contact from "./Component/Contact";


function App() {

  return (
    <>
      <Navnar />
      <HomeSection />
      <Projects />
      <Skills />
      <Contact />
    </>
  )
}

export default App
