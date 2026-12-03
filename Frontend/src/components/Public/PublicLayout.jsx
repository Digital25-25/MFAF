import { Outlet } from "react-router-dom"
import Nav from "./Nav"
import Footer from "./Footer"
function PublicLayout(){
    return(
        <div className="bg-overAllBgColor min-h-screen">
            <Nav />

            <Outlet />

            <Footer />
        </div>
    )
}
export default PublicLayout