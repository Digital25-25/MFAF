import { Link } from "react-router-dom"
import { Check, HandCoins, HouseHeart, Users } from "lucide-react"
function Education(){
    return(
        <section id="education">
            <div className="relative pro-gradient text-overAllBgColor mb-20">
                <div className="mx-auto max-w-6xl px-6 pb-15 pt-30">
                    <div className="mb-5 flex justify-center gap-2 text-sm tracking-widest">
                        <Link to="/#home">Home &gt;</Link>
                        <Link to="/#project">Project  &gt;</Link>
                        <Link to="/project/education" className="text-highlightBorderDetailsColor">Education Support</Link>
                    </div>
                    <span className="divider-gold">EDUCATION</span>
                    <h1 className="font-semibold font-crimson text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-center leading-[1.05] text-center">Education <span className="text-highlightBorderDetailsColor italic">Support</span></h1>
                    <p className="text-base sm:text-lg tracking-widest text-center mx-auto max-w-2xl">Helping children and young poeple stay in school, learn with confidence and reach their full potential.</p>
                </div>
            </div>
            <div className="relative mx-auto max-w-6xl px-6 grid gap-9 md:grid-cols-9">
                <div className="md:col-span-6">
                    <div className="pro-gradient h-120 w-full mb-14 rounded-4xl"></div>

                    <span className="project-divider mb-2">ABOUT THIS PROJECT</span>
                    <h1 className="font-semibold font-crimson text-linksSelectedButtonColor text-4xl sm:text-5xl">Every child deserves the chance to learn</h1>
                    <p className="mt-4 text-gray-500 text-lg sm:text-xl">Many families in our community struggle to cover the cost of schooling. Fees, uniforms and supplies can stand between a child and the classrom.</p>
                    <p className="mt-4 text-gray-500 text-lg sm:text-xl">Through our Education Support project, we remove those barriers by providing the resources and encouragement students need to stay in school and succeed.</p>

                    <span className="project-divider mt-14">WHAT WE DO</span>
                    <h2 className="font-semibold font-crimson text-linksSelectedButtonColor text-3xl sm:text-4xl">How we make a difference</h2>
                    <div className="mt-7 grid gap-4 md:grid-cols-2">
                        <div className="bg-white rounded-2xl flex gap-4 px-7 py-3 sm:px-9 sm:py-5">
                            <span className="bg-amber-100 p-2 rounded-full h-10 text-highlightBorderDetailsColor"><Check /></span>
                            <div>
                                <h4 className="font-bold font-crimson text-blue-900 text-xl">School supplies</h4>
                                <p className="text-gray-500 text-sm">Notebooks, bag, uniforms and learning materials for students in need.</p>
                            </div>
                        </div>
                        <div className="bg-white rounded-2xl flex gap-4 px-7 py-3 sm:px-9 sm:py-5">
                            <span className="bg-amber-100 p-2 rounded-full h-10 text-highlightBorderDetailsColor"><Check /></span>
                            <div>
                                <h4 className="font-bold font-crimson text-blue-900 text-xl">Tuition assistance</h4>
                                <p className="text-gray-500 text-sm">Help with school fees so that cost never ends a child's education.</p>
                            </div>
                        </div>
                        <div className="bg-white rounded-2xl flex gap-4 px-7 py-3 sm:px-9 sm:py-5">
                            <span className="bg-amber-100 p-2 rounded-full h-10 text-highlightBorderDetailsColor"><Check /></span>
                            <div>
                                <h4 className="font-bold font-crimson text-blue-900 text-xl">Learning support</h4>
                                <p className="text-gray-500 text-sm">Tutoring and study sessions to build confidence in key subjects.</p>
                            </div>
                        </div>
                        <div className="bg-white rounded-2xl flex gap-4 px-7 py-3 sm:px-9 sm:py-5">
                            <span className="bg-amber-100 p-2 rounded-full h-10 text-highlightBorderDetailsColor"><Check /></span>
                            <div>
                                <h4 className="font-bold font-crimson text-blue-900 text-xl">Back-to-school drives</h4>
                                <p className="text-gray-500 text-sm">Community drives that prepare students for each new school year.</p>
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
                        <h1 className="font-crimson font-semibold text-overAllBgColor text-3xl">Support <span className="text-highlightBorderDetailsColor italic">Education Support</span></h1>
                        <p className=" text-overAllBgColor text-sm tracking-widest leading-5">Your gift, big or small helps us reach more people through this project.</p>

                        <Link to="/#donate" className="mt-5 text-center don px-7 py-4 font-bold rounded-full ">Donate</Link>
                    </div>
                    <div className="mt-5 bg-white py-5 px-8 rounded-3xl">
                        <h1 className="font-bold font-crimson text-blue-900 text-2xl">Other projects</h1>
                        <ul className="mt-5 flex flex-col gap-5 text-sm tracking-widest">
                            <li className="text-gray-600 font-semibold flex items-center gap-3 hover:scale-105 transition-all"><span className="bg-amber-100 p-3 rounded-full bg-highlightBorderDetailsColor text-overAllBgColor"><Users /></span><Link to="/project/youth_mentorship">Youth Mentorship </Link></li>
                            <li className="text-gray-600 font-semibold flex items-center gap-3 hover:scale-105 transition-all border-t-2 border-t-gray-300 pt-4"><span className="bg-amber-100 p-3 rounded-full bg-highlightBorderDetailsColor text-overAllBgColor"><HandCoins /></span><Link to="/project/financial_assistance">Financial Assistance </Link></li>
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
export default Education