import React from 'react'
import { FaArrowRight } from "react-icons/fa6";
function AboutUs() {
  return (
    <section className="flex flex-col md:flex-row items-center justify-center gap-10 max-md:px-4">
            <div className="relative mt-30 shadow-2xl shadow-indigo-600/40 rounded-2xl overflow-hidden shrink-0">
            {/* ===============image for NGO================ */}
                <img className="max-w-md w-full md:h-120 object-cover rounded-2xl"
                    src="https://funender.com/wp-content/uploads/2018/09/NGO-Tips-Develop-Good-Relationship-with-Funders-1024x712.jpg"
                    alt="" />
                    {/* ===========end ngo image======= */}

                    {/* ============this is for join people============= */}
                <div className="flex items-center gap-1 max-w-72 absolute bottom-8 left-8 border p-4 rounded-xl">
                    <div className="flex -space-x-4 shrink-0">
                        <img src="https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=200" alt="image"
                            className="size-9 rounded-full border-[3px] border-white hover:-translate-y-1 transition z-1" />
                        <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200" alt="image"
                            className="size-9 rounded-full border-[3px] border-white hover:-translate-y-1 transition z-[2]" />
                        <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200&h=200&auto=format&fit=crop"
                            alt="image"
                            className="size-9 rounded-full border-[3px] border-white hover:-translate-y-1 transition z-[3]" />
                        <div
                            className="flex items-center justify-center text-xs  text-white size-10 rounded-full border-[3px] border-white bg-indigo-600 hover:-translate-y-1 transition z-[4]">
                            5000+
                        </div>
                    </div>
                    <p className="text-sm font-medium text-white items-center">Join our  community</p>
                </div>
                {/* ==========end join people========== */}
            </div>
            {/* =========text area=========== */}
            <div className="text-sm text-slate-600 mt-30 max-w-lg">
                <h1 className="text-xl uppercase font-semibold text-slate-700">What we do?</h1>
                <div className="w-24 h-[3px] rounded-full bg-gradient-to-r from-indigo-600 to-[#DDD9FF]"></div>
                <p className="mt-8"> <span className='text-black font-bold '>Empowering Communities</span>We engage with local communities to identify needs and support them with tools, training, and resources. </p>
                <p className="mt-4"> <span className='text-black font-bold '>Education & Awareness:</span>We run programs to promote education, literacy, and life skills among underprivileged children and youth.</p>
                <p className="mt-4"> <span className='text-black font-bold '>Health & Well-being:</span>We facilitate access to basic healthcare, nutrition, and hygiene for vulnerable populations..</p>
                 <p className="mt-4"> <span className='text-black font-bold '>Environment & Sustainability:</span>We lead efforts in environmental conservation, awareness campaigns, and green living practices.</p>
                 <p className="mt-4"> <span className='text-black font-bold '>Women & Child Welfare:</span>We advocate for the rights and empowerment of women and children through protection, education, and support programs.</p>
                
                <button className="flex items-center gap-2 mt-8 hover:-translate-y-0.5 transition bg-gradient-to-r from-indigo-600 to-[#8A7DFF] py-3 px-8 rounded-full text-white">
                    <span>Read more</span>
                   <FaArrowRight />
                </button>
            </div>
            {/* ===text are end=========== */}
        </section>
  )
}

export default AboutUs
