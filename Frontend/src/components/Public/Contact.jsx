import { useState } from 'react';
import { Mail, Phone, Send } from 'lucide-react';
import useIntersection from '../../Insection';

function Contact(){
    const ref = useIntersection();
    return(
        <section id="contact" className="section-pad relative pb-14">
            <div ref={ref} className="hide mx-auto max-w-6xl px-6">
                <div className="text-center">
                    <span className="mt-4 divider-gold">CONTACT</span>
                    <h2 className="mt-6 text-4xl sm:text-5xl md:text-6xl font-crimson text-center font-bold text-linksSelectedButtonColor">MESSAGE US &nbsp;?</h2>
                </div>
                <div className='mt-14 grid gap-10 lg:items-center lg:grid-cols-5'>
                    <div className="space-y-4 lg:col-span-2">
                        <a href="tel:+18883484007" className='flex items-start gap-4 bg-white rounded-2xl border border-conBorder p-4 hover-lift'>
                            <div className='bg-highlightBorderDetailsColor p-4 rounded-2xl'>
                                <Phone color='white'/> 
                            </div>
                            <div className="flex flex-col">
                                <span className="tracking-widest text-sm text-gray-500">TELEPHONE</span>
                                <span className="font-semibold text-linksSelectedButtonColor">+1-888-348-4007</span>
                            </div>
                        </a>
                        <a href="mailto:pauline@myfriendlyadvicefoundation.org" className='flex items-start gap-4 bg-white rounded-2xl border border-conBorder p-4 hover-lift'>
                            <div className='bg-highlightBorderDetailsColor p-4 rounded-2xl'>
                                <Mail color='white'/> 
                            </div>
                            <div className="flex flex-col">
                                <span className="tracking-widest text-sm text-gray-500">EMAIL</span>
                                <span className="font-semibold text-linksSelectedButtonColor wrap-anywhere">pauline@myfriendlyadvicefoundation.org</span>
                            </div>
                        </a>
                    </div>
                    <form className="lg:col-span-3 p-6 sm:p-10 border border-conBorder bg-white rounded-3xl">
                        <div className="grid gap-4 sm:grid-cols-2">
                            <div>
                                <label className='mb-1 block text-sm font-medium tracking-widest text-gray-500'>FIRST NAME</label>
                                <input type="text" className='border border-conBorder px-4 py-3 outline-none w-full rounded-xl focus:border-linksSelectedButtonColor focus:ring-2 focus:ring-conBorder transition' maxLength={120} required/>
                            </div>
                            <div>
                                <label className='mb-1 block text-sm font-medium tracking-widest text-gray-500'>LAST NAME</label>
                                <input type="text" className='border border-conBorder px-4 py-3 outline-none w-full rounded-xl focus:border-linksSelectedButtonColor focus:ring-2 focus:ring-conBorder transition' required/>
                            </div>
                            <div>
                                <label className='mb-1 block text-sm font-medium tracking-widest text-gray-500'>TELEPHONE</label>
                                <input type="tel" className='border border-conBorder px-4 py-3 outline-none w-full rounded-xl focus:border-linksSelectedButtonColor focus:ring-2 focus:ring-conBorder transition'/>
                            </div>
                            <div>
                                <label className='mb-1 block text-sm font-medium tracking-widest text-gray-500'>EMAIL</label>
                                <input type="email" className='border border-conBorder px-4 py-3 outline-none w-full rounded-xl focus:border-linksSelectedButtonColor focus:ring-2 focus:ring-conBorder transition' required/>
                            </div>
                        </div>
                        <div className="mt-4">
                                <label className='mb-1 block text-sm font-medium tracking-widest text-gray-500'>MESSAGE</label>
                                <textarea required rows="5" className='border border-conBorder px-4 py-3 outline-none w-full rounded-xl focus:border-linksSelectedButtonColor focus:ring-2 focus:ring-conBorder transition'></textarea> 
                        </div>
                        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                            <p className='text-xs text-gray-500'>Your information is kept strictly confidential.</p>
                            <button className='py-3 px-6 bg-linksSelectedButtonColor flex items-center gap-2 rounded-3xl font-medium text-overAllBgColor hover:scale-105 cursor-pointer'><Send /> Send</button>
                        </div>
                    </form>
                </div>
            </div>
        </section>
    )
}
export default Contact