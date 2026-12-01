import Home from "./Home"
import Nav from "./Nav"
import About from "./About"
import Contact from "./Contact"
import Donate from "./Donate"
import Footer from "./Footer"

function Public(){
  return(
    <div className="bg-overAllBgColor min-h-screen">
      <Nav />
      <Home />
      <About />
      <Donate />
      <Contact />
      <Footer />
    </div>
  )
}
export default Public