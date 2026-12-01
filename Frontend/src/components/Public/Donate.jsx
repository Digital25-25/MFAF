import useIntersection from "../../Insection"

function Donate(){
    const ref = useIntersection();
    return(
        <section id="donate" className="section-pad relative mt-20 pb-14 bg-donBGcOLOR">
            <div ref={ref} className="hide mx-auto max-w-6xl px-6 gap-12 grid md:grid-cols-2 md:items-center">
                <div className="relative">
                    <div className="absolute inset-0 z-0 rounded-[2rem] bg-gradient-to-br from-highlightBorderDetailsColor to-linksSelectedButtonColor blur-2xl"></div>
                    <img src="don.png" alt="Hands Nurturing New Growth.png" width="1200" height="1000" loading="lazy" className="w-full rounded-3xl object-cover relative z-10"/>
                </div>
                <div>
                    <span className="divider-gold">Make a donation</span>
                    <h2 className="mt-6 font-crimson text-4xl font-light text-linksSelectedButtonColor sm:text-5xl md:text-6xl">One gesture, one life change.</h2>
                    <p className="mt-6 text-lg leading-relaxed text-gray-600">Every contribution helps MFA Foundation empower lives and build brighter futures through essential community support. Donate securely through our Convergepay donation platform and make a difference.</p>
                    <div className="mt-8 p-6 sm:p-8 rounded-3xl border border-highlightBorderDetailsColor bg-overAllBgColor">
                        <div>
                            <h3 className="font-crimson text-lg text-linksSelectedButtonColor">Donate via Convergepay</h3>
                            <p className="text-sm text-gray-500">Direct, fast, and secure payment.</p>
                        </div>
                        <ol className="mt-5 space-y-2 5 text-sm text-gray-500">
                            <li className="flex items-start gap-2.5">
                                <span className="mt-0 5 flex h-5 w-5 shrink-0 bg-donBGcOLOR items-center justify-center rounded-full text-xs font-semibold">1</span>
                                Click the "Pay with Convergepay" button. 
                            </li>
                            <li className="flex items-start gap-2.5">
                                <span className="mt-0 5 flex h-5 w-5 shrink-0 bg-donBGcOLOR items-center justify-center rounded-full text-xs font-semibold">2</span>
                                Enter the amount you wish to donate.
                            </li>
                            <li className="flex items-start gap-2.5">
                                <span className="mt-0 5 flex h-5 w-5 shrink-0 bg-donBGcOLOR items-center justify-center rounded-full text-xs font-semibold">3</span>
                                Complete the checkout form by providing the required information. 
                            </li>
                            <li className="flex items-start gap-2.5">
                                <span className="mt-0 5 flex h-5 w-5 shrink-0 bg-donBGcOLOR items-center justify-center rounded-full text-xs font-semibold">4</span>
                                Submit Payment. 
                            </li>
                        </ol>
                        <div className="mt-6 flex flex-col gap-4">
                            <a href="https://www.convergepay.com/hosted-payments?ssl_txn_auth_token=vBWh8N2fQH%2Bp9O2Jm4xvQwAAAYgBri7Z'" target="_blank" rel="noopener noreferer" className="text-center text-lg font-semibold p-4 don rounded-full hover:scale-103 hover:-translate-y-1 transition delay-150 duration-300 ease-in-out">Pay with Convergepay</a>
                            <p className="text-center text-sm text-gray-500 font-medium">Your donation goes directly into our account.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
export default Donate