import { Routes, Route } from "react-router-dom"
import PublicLayout from "./components/Public/PublicLayout"
import Home from "./components/Public/Home"
import Education from "./components/Public/Education"

function App(){
  return(
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/project/education" element={<Education />} />
      </Route>
    </Routes>
  )
}
export default App