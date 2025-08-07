import { useState } from "react";
import NgoButton from "./button/Button";
import { useNavigate } from "react-router-dom";

export default function HeroSection() {
  const naviget = useNavigate()
  

  return (
    <section className="bg-gray-900">
      <main className="flex items-center flex-col justify-between bg-[url('https://www.cry.org/wp-content/uploads/donate-to-cry-ngo.png')] bg-cover text-sm text-white max-md:px-4 text-center h-[785px]">
        

        {/* Hero Content */}
        <div className="text1 flex p-5 mt-30 flex-col items-start  w-full justify-items-start">
          <p className="text-4xl md:text-[40px] text-black font-bold">
             Together, We Build a Better World.
          </p>
          <div className=" border-amber-200 text-black md:w-160 items-start left-0 md:font-semibold md:text-xl">
            <p>We are a community-driven NGO committed to creating real impact where it matters most. Join us in building hope, opportunity, and lasting change.</p>
            <p>Our mission is simple: to uplift, empower, and transform. Through grassroots action and collective support, we’re creating brighter futures every day.</p>

            <div className="flex  gap-3 items-center ml-1 md:ml-35 flex-col md:flex-row">
              <button onClick={()=>naviget("/form")} className="border px-5 py-3 bg-amber-700 rounded font-bold hover:bg-transparent hover:border">Join Us</button>
              <button className="border-1 px-5 py-3  rounded font-bold hover:bg-amber-700 hover:border-none">See more </button>
            </div>
          </div>
          
        </div>
        <div>
          <img src="https://i.pinimg.com/736x/c6/8a/65/c68a6587b3514384b355f89b09716a09.jpg" alt="" className="md:hidden"/>
        </div>
        

        
      </main>
    </section>
  );
}
