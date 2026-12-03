import useIntersection from "../../Insection"

function HomeSection(){
    const ref = useIntersection();
    return(
        <section id="home" className="relative min-h-[100svh] w-full overflow-hidden ">
            <img src="heroBg.png" alt="Happy children" className="absolute inset-0 h-full w-full object-cover"/>
            <div className="absolute inset-0 hero-gradient"></div>
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgb(11_31_58_/_0.6)_100%)]"></div>

            <div ref={ref} className="hide relative z-10 mx-auto flex min-h-[100svh] max-w-6xl flex-col items-center justify-center px-6 py-32 text-center">
                <div className="mb-8 flex flex-col items-center visible">
                    <div className="relative">
                        <div className="absolute inset-0 bg-goldBlur blur-2xl"></div>
                        <img src="logo1.png" alt="MFAF Logo" className="w-75 h-60 relative"/>
                    </div>
                    <span className="mt-6 divider-gold">MY FRIENDLY ADVICE FOUNDATION</span>
                </div>
                 <h1 className="font-crimson text-white text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-semibold text-center leading-[1.05]">Together, <br />
                <span className="italic text-gradient-gold">Emopwering and Building Future.</span></h1>
                <p className="reveal text-base sm:text-lg text-white text-center max-w-2xl">
                    MFA Foundation is dedicated to empowering individuals to reach their full potential by providing the resources, guidance, and opportunities they need to succeed and build a brighter future. Through education, mentorship, financial assistance, and essential community support, we help individuals and families overcome challenges, achieve independence, and find their path in life.  
                </p>
                <a href="#donate" className="mt-4 don px-7 py-4 font-semibold rounded-full hover:scale-103 hover:-translate-y-1 transition delay-150 duration-300 ease-in-out">Make a donation</a>
            </div>
                <div class="pointer-events-none absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-b from-transparent to-overAllBgColor"></div>
        </section>
    )
}
export default HomeSection