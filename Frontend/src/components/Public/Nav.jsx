import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { Menu, X } from "lucide-react"

function Nav(){
    const [isScrolled, setIScrolled] = useState(false)
    const [isClicked, setIsClicked] = useState(false)
    useEffect(() => {
        const handleScroll = () => {
            setIScrolled(window.scrollY > 0)
        }
        window.addEventListener('scroll', handleScroll)
        return() => {
            window.removeEventListener('scroll', handleScroll)
        }
    }, [])
    return(
        <header className={`fixed inset-x-0 top-0 z-50 ${isClicked || isScrolled  ? "bg-overAllBgColor shadow-lg" : ""}`}>
            <div className={`relative flex justify-between items-center p-4 ${isScrolled && "py-2"} text-overAllBgColor`}>
                <a href="#home" className="flex items-center">
                    <img src="/logo1.png" alt="Foundation Logo" className="w-18 h-15"/>
                    <div className="hidden sm:block leading-tight">
                        <h1 className={`text-lg font-staatliches -mb-2 ${isClicked || isScrolled ? "text-linksSelectedButtonColor" : ""}`}>My Friendly Advice Foundation</h1>
                        <p className="font-semibold text-highlightBorderDetailsColor">Empowering  .  Guiding  .  Inspiring</p>
                    </div>
                </a>
                <nav className={`${isClicked ? "absolute flex flex-col items-start inset-x-0 top-full bg-overAllBgColor shadow-lg p-4 text-linksSelectedButtonColor" : "hidden"} lg:flex xl:gap-8 items-center gap-4 font-bold ${isScrolled ? "text-linksSelectedButtonColor" : ""} `}>
                    <Link to="/#home" onClick={() => setIsClicked(false)} className={`${isClicked ? "text-lg " : "text-sm"} font-medium transition-colors relative after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-highlightBorderDetailsColor after:transition-all hover:after:w-full`}>Home</Link>
                    <Link to="/#about" onClick={() => setIsClicked(false)} className={`${isClicked ? "text-lg border-t border-t-conBorder w-full pt-3" : "text-sm"} font-medium transition-colors relative after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-highlightBorderDetailsColor after:transition-all hover:after:w-full`}>About us</Link>
                    <Link to="/#project" onClick={() => setIsClicked(false)} className={`${isClicked ? "text-lg border-t border-t-conBorder w-full pt-3" : "text-sm"} font-medium transition-colors relative after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-highlightBorderDetailsColor after:transition-all hover:after:w-full`}>Project & Activities</Link>
                    <Link to="/#contact" onClick={() => setIsClicked(false)} className={`${isClicked ? "text-lg border-t border-t-conBorder w-full pt-3" : "text-sm"} font-medium transition-colors relative after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-highlightBorderDetailsColor after:transition-all hover:after:w-full`}>Contact us</Link>
                    <Link to="/#donate" onClick={() => setIsClicked(false)} className="block sm:hidden text-black text-lg don px-7 py-2 mt-2 w-full text-center font-semibold rounded-full hover:scale-103 hover:-translate-y-1 transition delay-150 duration-300 ease-in-out">Dontate</Link>
                </nav>
                <div className="flex items-center gap-3">
                    <Link to="#donate" className="hidden sm:inline-flex text-black don px-7 py-2 font-semibold rounded-full hover:scale-103 hover:-translate-y-1 transition delay-150 duration-300 ease-in-out">Dontate</Link>
                    {isClicked ? <button onClick={() => (setIsClicked(!isClicked))} className="lg:hidden"><span className={`${isClicked || isScrolled ? "text-linksSelectedButtonColor" : ""}`}><X /></span></button> : <button onClick={() => (setIsClicked(!isClicked))} className="lg:hidden"><span className={`${isScrolled && "text-linksSelectedButtonColor"}`}><Menu /></span></button>}
                </div>
            </div>
        </header>
    )
}
export default Nav