import useIntersection from "../../Insection"

function About(){
    const ref = useIntersection();
    return(
        <section id="about" className="section-pad relative">
            <div ref={ref} className="hide mx-auto max-w-6xl px-6">
                <div>
                    <span className="mt-4 divider-gold">ABOUT US</span>
                    <h2 className="mt-6 text-4xl sm:text-5xl md:text-6xl font-crimson text-center font-bold text-linksSelectedButtonColor">WHO WE ARE &nbsp;?</h2>
                </div>
                <div className="mt-14 grid gap-12 md:grid-cols-2 md:items-center">
                    <div className="space-y-5 leading-relaxed text-lg">
                        <p><span className="font-bold text-linksSelectedButtonColor">My Friendly Advice Foundation</span> is a humanitarian organization dedicated to providing assistance and support to the most vulnerable members of society.</p>
                        <p>We believe that every action, no matter how small, can transform a life. Our commitment is built on strong values that guide each of our initiatives.</p>
                        <ul className="flex flex-wrap gap-3">
                            <li className="rounded-full bg-[#C3DCE6] border border-linksSelectedButtonColor text-sm font-medium py-2 px-4">Solidarity</li>
                            <li className="rounded-full bg-[#C3DCE6] border border-linksSelectedButtonColor text-sm font-medium py-2 px-4">Sharing</li>
                            <li className="rounded-full bg-[#C3DCE6] border border-linksSelectedButtonColor text-sm font-medium py-2 px-4">Respect</li>
                            <li className="rounded-full bg-[#C3DCE6] border border-linksSelectedButtonColor text-sm font-medium py-2 px-4">Hope</li>
                            <li className="rounded-full bg-[#C3DCE6] border border-linksSelectedButtonColor text-sm font-medium py-2 px-4">Humanity</li>
                        </ul>
                    </div>
                    <div className="relative">
                        <div className="grid grid-cols-2 gap-4">
                            <img src="Aid1.png" loading="lazy" alt="Warm Community Aid Distribution" className="rounded-2xl h-56 w-full object-cover shadow"/>
                            <img src="Aid2.png" loading="lazy" alt="Community Mentoring Circle" className="mt-8 rounded-2xl h-56 w-full object-cover shadow"/>
                            <img src="Aid3.png" loading="lazy" alt="Hopeful Embrace and Aid Supplies" className="rounded-2xl h-56 w-full object-cover shadow"/>
                            <img src="Aid4.png" loading="lazy" alt="Building a Brighter Future Together" className="mt-8 rounded-2xl h-56 w-full object-cover shadow"/>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
export default About