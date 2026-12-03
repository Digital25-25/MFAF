import { Link } from "react-router-dom"
import { Check, GraduationCap, HandCoins, Users } from "lucide-react"
function Community(){
    return(
        <section id="education">
            <div className="relative pro-gradient text-overAllBgColor mb-20">
                <div className="mx-auto max-w-6xl px-6 pb-15 pt-30">
                    <div className="mb-5 flex justify-center gap-2 text-sm tracking-widest">
                        <Link to="/#home">Home &gt;</Link>
                        <Link to="/#project">Project  &gt;</Link>
                        <Link to="/project/community_outreach" className="text-highlightBorderDetailsColor">Community Outreach</Link>
                    </div>
                    <span className="divider-gold">COMMUNITY</span>
                    <h1 className="font-semibold font-crimson text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-center leading-[1.05] text-center">Community <span className="text-highlightBorderDetailsColor italic">Outreach</span></h1>
                    <p className="text-base sm:text-lg tracking-widest text-center mx-auto max-w-2xl">Bringing essential support, care an hope directly to the communities we serve.</p>
                </div>
            </div>
            <div className="relative mx-auto max-w-6xl px-6 grid gap-9 md:grid-cols-9">
                <div className="md:col-span-6">
                    <div className="pro-gradient h-120 w-full mb-14 rounded-4xl"></div>

                    <span className="project-divider mb-2">ABOUT THIS PROJECT</span>
                    <h1 className="font-semibold font-crimson text-linksSelectedButtonColor text-4xl sm:text-5xl">Stronger together, as one community</h1>
                    <p className="mt-4 text-gray-500 text-lg sm:text-xl">Real change happens when communities come together. Many neighbourhoods lack access to food, health information and basic services.</p>
                    <p className="mt-4 text-gray-500 text-lg sm:text-xl">Through Community Outreach, our team and volunteers go where help is needed most, delivering support and building lasting connections.</p>

                    <span className="project-divider mt-14">WHAT WE DO</span>
                    <h2 className="font-semibold font-crimson text-linksSelectedButtonColor text-3xl sm:text-4xl">How we make a difference</h2>
                    <div className="mt-7 grid gap-4 md:grid-cols-2">
                        <div className="bg-white rounded-2xl flex gap-4 px-7 py-3 sm:px-9 sm:py-5">
                            <span className="bg-amber-100 p-2 rounded-full h-10 text-highlightBorderDetailsColor"><Check /></span>
                            <div>
                                <h4 className="font-bold font-crimson text-blue-900 text-xl">Food drives</h4>
                                <p className="text-gray-500 text-sm">Collecting and distributing food to familes who need it most.</p>
                            </div>
                        </div>
                        <div className="bg-white rounded-2xl flex gap-4 px-7 py-3 sm:px-9 sm:py-5">
                            <span className="bg-amber-100 p-2 rounded-full h-10 text-highlightBorderDetailsColor"><Check /></span>
                            <div>
                                <h4 className="font-bold font-crimson text-blue-900 text-xl">Health awareness</h4>
                                <p className="text-gray-500 text-sm">Sessions that share information on hygiene, nutrition and wellbeing.</p>
                            </div>
                        </div>
                        <div className="bg-white rounded-2xl flex gap-4 px-7 py-3 sm:px-9 sm:py-5">
                            <span className="bg-amber-100 p-2 rounded-full h-10 text-highlightBorderDetailsColor"><Check /></span>
                            <div>
                                <h4 className="font-bold font-crimson text-blue-900 text-xl">Volunteer days</h4>
                                <p className="text-gray-500 text-sm">Bringing people together to clean, build and care for shared spaces.</p>
                            </div>
                        </div>
                        <div className="bg-white rounded-2xl flex gap-4 px-7 py-3 sm:px-9 sm:py-5">
                            <span className="bg-amber-100 p-2 rounded-full h-10 text-highlightBorderDetailsColor"><Check /></span>
                            <div>
                                <h4 className="font-bold font-crimson text-blue-900 text-xl">Family visits</h4>
                                <p className="text-gray-500 text-sm">Reaching out to elderly and vulnerable people in their homes.</p>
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
                        <h1 className="font-crimson font-semibold text-overAllBgColor text-3xl">Support <span className="text-highlightBorderDetailsColor italic">Community Outreach</span></h1>
                        <p className=" text-overAllBgColor text-sm tracking-widest leading-5">Your gift, big or small helps us reach more people through this project.</p>

                        <Link to="/#donate" className="mt-5 text-center don px-7 py-4 font-bold rounded-full ">Donate</Link>
                    </div>
                    <div className="mt-5 bg-white py-5 px-8 rounded-3xl">
                        <h1 className="font-bold font-crimson text-blue-900 text-2xl">Other projects</h1>
                        <ul className="mt-5 flex flex-col gap-5 text-sm tracking-widest">
                            <li className="text-gray-600 font-semibold flex items-center gap-3 hover:scale-105 transition-all"><span className="bg-amber-100 p-3 rounded-full bg-highlightBorderDetailsColor text-overAllBgColor"><GraduationCap /></span><Link to="/project/education">Education Support </Link></li>
                            <li className="text-gray-600 font-semibold flex items-center gap-3 hover:scale-105 transition-all border-t-2 border-t-gray-300 pt-4"><span className="bg-amber-100 p-3 rounded-full bg-highlightBorderDetailsColor text-overAllBgColor"><Users /></span><Link to="/project/youth_mentorship">Youth Mentorship </Link></li>
                            <li className="text-gray-600 font-semibold flex items-center gap-3 hover:scale-105 transition-all border-t-2 border-t-gray-300 pt-4"><span className="bg-amber-100 p-3 rounded-full bg-highlightBorderDetailsColor text-overAllBgColor"><HandCoins /></span><Link to="/project/financial_assistance">Financial Assistance </Link></li>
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
export default Community