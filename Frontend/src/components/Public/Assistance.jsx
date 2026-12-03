import { Link } from "react-router-dom"
import { Check, GraduationCap, HouseHeart, Users } from "lucide-react"
function Assistance(){
    return(
        <section id="education">
            <div className="relative pro-gradient text-overAllBgColor mb-20">
                <div className="mx-auto max-w-6xl px-6 pb-15 pt-30">
                    <div className="mb-5 flex justify-center gap-2 text-sm tracking-widest">
                        <Link to="/#home">Home &gt;</Link>
                        <Link to="/#project">Project  &gt;</Link>
                        <Link to="/project/financial_assistance" className="text-highlightBorderDetailsColor">Financial Assistance</Link>
                    </div>
                    <span className="divider-gold">ASSISTANCE</span>
                    <h1 className="font-semibold font-crimson text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-center leading-[1.05] text-center">Financial <span className="text-highlightBorderDetailsColor italic">Assistance</span></h1>
                    <p className="text-base sm:text-lg tracking-widest text-center mx-auto max-w-2xl">Standing with vulnerable families during difficult times and helping them move toward independence.</p>
                </div>
            </div>
            <div className="relative mx-auto max-w-6xl px-6 grid gap-9 md:grid-cols-9">
                <div className="md:col-span-6">
                    <div className="pro-gradient h-120 w-full mb-14 rounded-4xl"></div>

                    <span className="project-divider mb-2">ABOUT THIS PROJECT</span>
                    <h1 className="font-semibold font-crimson text-linksSelectedButtonColor text-4xl sm:text-5xl">Support wwhen it matter Moments</h1>
                    <p className="mt-4 text-gray-500 text-lg sm:text-xl">Unexpected hardship can push a family into crisis overnight. A lost job, an illness or an emergency can make meeting basic needs impossible.</p>
                    <p className="mt-4 text-gray-500 text-lg sm:text-xl">Our Financial Assistance project offers direct, pratical support to families in need, alongiside guidance that helps them regain stability.</p>

                    <span className="project-divider mt-14">WHAT WE DO</span>
                    <h2 className="font-semibold font-crimson text-linksSelectedButtonColor text-3xl sm:text-4xl">How we make a difference</h2>
                    <div className="mt-7 grid gap-4 md:grid-cols-2">
                        <div className="bg-white rounded-2xl flex gap-4 px-7 py-3 sm:px-9 sm:py-5">
                            <span className="bg-amber-100 p-2 rounded-full h-10 text-highlightBorderDetailsColor"><Check /></span>
                            <div>
                                <h4 className="font-bold font-crimson text-blue-900 text-xl">Emergency support</h4>
                                <p className="text-gray-500 text-sm">Help for families facing urgent needs such as food, rent or medical care.</p>
                            </div>
                        </div>
                        <div className="bg-white rounded-2xl flex gap-4 px-7 py-3 sm:px-9 sm:py-5">
                            <span className="bg-amber-100 p-2 rounded-full h-10 text-highlightBorderDetailsColor"><Check /></span>
                            <div>
                                <h4 className="font-bold font-crimson text-blue-900 text-xl">Basic needs packages</h4>
                                <p className="text-gray-500 text-sm">Essential household items for families going through hardship.</p>
                            </div>
                        </div>
                        <div className="bg-white rounded-2xl flex gap-4 px-7 py-3 sm:px-9 sm:py-5">
                            <span className="bg-amber-100 p-2 rounded-full h-10 text-highlightBorderDetailsColor"><Check /></span>
                            <div>
                                <h4 className="font-bold font-crimson text-blue-900 text-xl">Financial guidance</h4>
                                <p className="text-gray-500 text-sm">Pratical advice on budgeting and managing household finances.</p>
                            </div>
                        </div>
                        <div className="bg-white rounded-2xl flex gap-4 px-7 py-3 sm:px-9 sm:py-5">
                            <span className="bg-amber-100 p-2 rounded-full h-10 text-highlightBorderDetailsColor"><Check /></span>
                            <div>
                                <h4 className="font-bold font-crimson text-blue-900 text-xl">Small business help</h4>
                                <p className="text-gray-500 text-sm">Support for parents starting small income-generating activities.</p>
                            </div>
                        </div>
                    </div>

                    <span className="project-divider mt-14">GALLERY</span>
                    <h2 className="font-semibold font-crimson text-linksSelectedButtonColor text-3xl sm:text-4xl mb-7">Moments from the field</h2>

                    <div className="md:mb-10 grid gap-3 lg:grid-cols-2">
                        <div className="pro-gradient h-60 rounded-3xl"></div>
                        <div className=" flex gap-3">
                            <div className="pro-gradient border h-60 w-full rounded-3xl"></div>
                            <div className="pro-gradient h-60 w-full rounded-3xl"></div>
                        </div>
                    </div>                    
                </div>
                <div className="md:col-span-3">
                    <div className="pro-gradient py-5 px-8 rounded-3xl flex flex-col gap-4">
                        <h1 className="font-crimson font-semibold text-overAllBgColor text-3xl">Support <span className="text-highlightBorderDetailsColor italic">Financial Assistance</span></h1>
                        <p className=" text-overAllBgColor text-sm tracking-widest leading-5">Your gift, big or small helps us reach more people through this project.</p>

                        <Link to="/#donate" className="mt-5 text-center don px-7 py-4 font-bold rounded-full ">Donate</Link>
                    </div>
                    <div className="mt-5 bg-white py-5 px-8 rounded-3xl">
                        <h1 className="font-bold font-crimson text-blue-900 text-2xl">Other projects</h1>
                        <ul className="mt-5 flex flex-col gap-5 text-sm tracking-widest">
                            <li className="text-gray-600 font-semibold flex items-center gap-3 hover:scale-105 transition-all"><span className="bg-amber-100 p-3 rounded-full bg-highlightBorderDetailsColor text-overAllBgColor"><GraduationCap /></span><Link to="/project/education">Education Support </Link></li>
                            <li className="text-gray-600 font-semibold flex items-center gap-3 hover:scale-105 transition-all border-t-2 border-t-gray-300 pt-4"><span className="bg-amber-100 p-3 rounded-full bg-highlightBorderDetailsColor text-overAllBgColor"><Users /></span><Link to="/project/youth_mentorship">Youth Mentorship </Link></li>
                            <li className="text-gray-600 font-semibold flex items-center gap-3 hover:scale-105 transition-all border-t-2 border-t-gray-300 pt-4"><span className="bg-amber-100 p-3 rounded-full bg-highlightBorderDetailsColor text-overAllBgColor"><HouseHeart /></span><Link to="/project/community_outreach">Community Outreach </Link></li>
                        </ul>
                    </div>
                    <div className="mt-5 mb-5 md:mb-0 bg-white py-5 px-8 rounded-3xl flex flex-col">
                        <h1 className="font-bold font-crimson text-blue-900 text-2xl">Have a question?</h1>
                        <p className="text-gray-500 mt-2">Want to partner with us or learn more about this project? We'd love to hear from you.</p>

                        <Link to="/#contact" className="bg-linksSelectedButtonColor mt-5 p-5 rounded-4xl text-center font-bold text-overAllBgColor">Contact us</Link>
                    </div>
                </div>
            </div>            
          </section>
    )
}
export default Assistance