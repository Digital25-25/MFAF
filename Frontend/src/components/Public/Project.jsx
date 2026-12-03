import useIntersection from "../../Insection"
import { GraduationCap, HandCoins, HouseHeart, Users } from "lucide-react";
import { Link } from "react-router-dom";
function Project(){
    const ref = useIntersection();
    return(
        <section id="project" className="section-pad relative mt-14 pb-20 bg-projBgColor">
            <div ref={ref} className="hide mx-auto max-w-6xl px-6">
                <div>
                    <span className="mt-4 divider-gold">PROJECT & ACTIVITES</span>
                    <h2 className="mt-6 text-4xl sm:text-5xl md:text-6xl font-crimson text-center font-bold text-linksSelectedButtonColor">WHAT DO WE <span className="text-highlightBorderDetailsColor">DO</span></h2>
                    <p className="text-center text-gray-500 mx-auto max-w-2xl tracking-widest">Through education, mentorship, financial assistance and essenstial comunity support, we help individuals and families overcome challenges and build a brighter future.</p>
                    <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 md:items-center">
                        <div className="shadow-lg bg-white rounded-2xl ">
                            <div className="h-50 bg-[url('/educa.png')] bg-cover bg-center rounded-t-2xl  relative">
                                <div className="absolute inset-0 rounded-t-2xl hero-gradient"></div>
                                <div className="rounded-full h-15 w-15 bg-highlightBorderDetailsColor border-5 border-white shadow-xl absolute inset-0 top-42 left-5 text-overAllBgColor flex justify-center items-center"><GraduationCap /></div>
                            </div>
                            <div className="p-8 sm:p-6">
                                <h3 className="my-3 font-medium font-staatliches text-highlightBorderDetailsColor">EDUCATION</h3>
                                <span className="font-crimson font-bold text-3xl text-linksSelectedButtonColor">Education Support</span>
                                <p className="mt-2 mb-4 text-sm text-gray-400 tracking-widest">Providing school supplies, tuition help and learning resources so children and young people can stay in school and reach their full potential.</p>

                                <Link to="/project/education" className="font-bold text-sm text-linksSelectedButtonColor">Learn more &rarr;</Link>
                            </div>
                        </div>
                        <div className="shadow-lg bg-white rounded-2xl ">
                            <div className="h-50 bg-[url('/mentorship.png')] bg-cover bg-center rounded-t-2xl  relative">
                                <div className="absolute inset-0 rounded-t-2xl hero-gradient"></div>
                                <div className="rounded-full h-15 w-15 bg-highlightBorderDetailsColor border-5 border-white shadow-xl absolute inset-0 top-42 left-5 text-overAllBgColor flex justify-center items-center"><Users /></div>
                            </div>
                            <div className="p-8 sm:p-6">
                                <h3 className="my-3 font-medium font-staatliches text-highlightBorderDetailsColor">MENTORSHIP</h3>
                                <span className="font-crimson font-bold text-3xl text-linksSelectedButtonColor">Youth Mentorship</span>
                                <p className="mt-2 mb-9 text-sm text-gray-400 tracking-widest">Pairing young people with caring mentors who offer guidance, life skills and encouragement to help them find their path in life.</p>

                                <Link to="project/youth_mentorship" className="font-bold text-sm text-linksSelectedButtonColor">Learn more &rarr;</Link>
                            </div>
                        </div>
                        <div className="shadow-lg bg-white rounded-2xl ">
                            <div className="h-50 bg-[url('/financial.png')] bg-cover bg-center rounded-t-2xl  relative">
                                <div className="absolute inset-0 rounded-t-2xl hero-gradient"></div>
                                <div className="rounded-full h-15 w-15 bg-highlightBorderDetailsColor border-5 border-white shadow-xl absolute inset-0 top-42 left-5 text-overAllBgColor flex justify-center items-center"><HandCoins /></div>
                            </div>
                            <div className="p-8 sm:p-6">
                                <h3 className="my-3 font-medium font-staatliches text-highlightBorderDetailsColor">ASSISTANCE</h3>
                                <span className="font-crimson font-bold text-3xl text-linksSelectedButtonColor">Financial Assistance</span>
                                 <p className="mt-2 mb-9 text-sm text-gray-400 tracking-widest">Offering direct support to vulnerable familes during difficult times, helping them meet basic needs and move toward independence.</p>

                                <Link to="project/financial_assistance" className="font-bold text-sm text-linksSelectedButtonColor">Learn more &rarr;</Link>
                            </div>
                        </div>
                        <div className="shadow-lg bg-white rounded-2xl ">
                            <div className="h-50 bg-[url('/reach.png')] bg-cover bg-center rounded-t-2xl  relative">
                                <div className="absolute inset-0 rounded-t-2xl hero-gradient"></div>
                                <div className="rounded-full h-15 w-15 bg-highlightBorderDetailsColor border-5 border-white shadow-xl absolute inset-0 top-42 left-5 text-overAllBgColor flex justify-center items-center"><HouseHeart /></div>
                            </div>
                            <div className="p-8 sm:p-6">
                                <h3 className="my-3 font-medium font-staatliches text-highlightBorderDetailsColor">COMMUNITY</h3>
                                <span className="font-crimson font-bold text-3xl text-linksSelectedButtonColor">Community Outreach</span>
                                 <p className="mt-2 mb-9 text-sm text-gray-400 tracking-widest">Organising food drives, health awareness and local outreach activities that bring essential support to the communities we serve.</p>
                                <Link to="project/community_outreach" className="font-bold text-sm text-linksSelectedButtonColor">Learn more &rarr;</Link>
                            </div>
                        </div>

                    </div>
                    <div className="mt-14 grid gap-5 md:grid-cols-5 md:items-center p-14 bg-linear-to-r from-blue-900 to-linksSelectedButtonColor rounded-4xl">
                        <div className="md:col-span-3 text-overAllBgColor">
                            <h1 className="font-crimson font-bold text-5xl">Every action, no matter how small, <span className="text-highlightBorderDetailsColor italic">can transform a life.</span></h1>
                            <p className="text-lg mt-2">Support one of our projects so that we can empower more individuals and families.</p>
                        </div>
                        <div className="md:col-span-2 flex md:justify-end">
                            <Link to="project/donate" className="don px-7 py-4 font-semibold rounded-full">Make a donation</Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
export default Project