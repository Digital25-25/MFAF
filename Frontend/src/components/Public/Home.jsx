import HomeSection from "./HomeSection"
import Nav from "./Nav"
import About from "./About"
import Contact from "./Contact"
import Donate from "./Donate"
import Footer from "./Footer"
import Project from "./Project"
import { Route, Routes } from "react-router-dom"
import Education from "./Education"

function Home(){
  return(
    <div className="bg-overAllBgColor min-h-screen">
      <HomeSection />
      <About />
      <Project />
      <Donate />
      <Contact /> 
    </div>
  )
}
export default Home