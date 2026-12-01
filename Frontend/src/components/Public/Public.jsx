import Home from "./Home"
import Nav from "./Nav"
import About from "./About"
import Contact from "./Contact"
import Donate from "./Donate"
import Footer from "./Footer"
import Project from "./Project"

function Public(){
  return(
    <div className="bg-overAllBgColor min-h-screen">
      <Nav />
      <Home />
      <About />
      <Project />
      <Donate />
      <Contact />
      <Footer />
    </div>
  )
}
export default Public