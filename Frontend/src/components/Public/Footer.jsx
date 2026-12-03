import useIntersection from "../../Insection";
function Footer(){
    const ref = useIntersection();
    const date = new Date;
    const year = date.getFullYear();
    return(
        <footer className="relative footerBg pt-20 pb-8">
            <div ref={ref} className="hide mx-auto max-w-7xl px-6">
                <div className="grid gap-10 md:grid-cols-4">
                    <div className="md:col-span-2">
                        <div className="flex items-center gap-3">
                            <img src="/logo1.png" alt="MFA Foundation" className="h-14 w-14 rounded-full object-cover" />
                            <div>
                                <div className="font-staatliches text-overAllBgColor text-2xl font-semi-bold">Hayat Foundation</div>
                                <div className="text-sm uppercase tracking-[0.25em] text-highlightBorderDetailsColor font-medium">Empowering . Guiding . Inspiring</div>
                            </div>
                        </div>
                        <p className="mt-6 max-w-md font-crimson text-2xl italic text-overAllBgColor">"Together, Emopwering and Building Future."</p>
                        
                    </div>
                    <div>
                        <div className="text-sm font-bold uppercase tracking-widest text-highlightBorderDetailsColor">Navigation</div>
                        <ul className="mt-4 space-y-2 text-overAllBgColor">
                            <li><a href="#home" className="hover:text-highlightBorderDetailsColor transition-colors">Home</a></li>
                            <li><a href="#about" className="hover:text-highlightBorderDetailsColor transition-colors">About us</a></li>
                            <li><a href="#project" className="hover:text-highlightBorderDetailsColor transition-colors">Project & Acivities</a></li>
                            <li><a href="#contact" className="hover:text-highlightBorderDetailsColor transition-colors">Contact us</a></li>
                            <li><a href="#donate" className="hover:text-highlightBorderDetailsColor transition-colors">Donate</a></li>
                        </ul>
                    </div>
                    <div>
                        <div className="text-sm font-bold uppercase tracking-widest text-highlightBorderDetailsColor">Informations</div>
                        <ul className="mt-4 space-y-2 text-overAllBgColor">
                            <li><a href="mailto:pauline@myfriendlyadvicefoundation.org" className="hover:text-highlightBorderDetailsColor transition-colors wrap-anywhere">pauline@myfriendlyadvicefoundation.org</a></li>
                            <li><a href="tel:+18883484007" className="hover:text-highlightBorderDetailsColor transition-colors">+1-888-348-4007</a></li>
                        </ul>
                    </div>
                </div>
                <div className="mt-14 border-t border-overAllBgColor text-sm pt-6 text-center text-overAllBgColor">&copy; {year} My Friendly Advice Foundation - All rights reserved.</div>
            </div>
        </footer>
    )
}
export default Footer