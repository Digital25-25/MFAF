import { Routes, Route } from "react-router-dom"
import PublicLayout from "./components/Public/PublicLayout"
import Home from "./components/Public/Home"
import Education from "./components/Public/Education"
import Youth from "./components/Public/Youth"
import Assistance from "./components/Public/Assistance"
import Community from "./components/Public/Community"

function App(){
  return(
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/project/education" element={<Education />} />
        <Route path="/project/youth_mentorship" element={<Youth />} />
        <Route path="/project/financial_assistance" element={<Assistance />} />
        <Route path="/project/community_outreach" element={<Community />} />
      </Route>
    </Routes>
  )
}
export default App