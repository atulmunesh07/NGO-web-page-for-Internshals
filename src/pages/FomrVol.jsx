import React from 'react'

function VolFrom() {
  return (
       <section className="bg-gray-900">
      <main className="flex items-center flex-col  justify-between bg-[url('https://img.freepik.com/premium-vector/colored-pens-with-white-hearts-palms-support-group-helping-hand-vector-illustration_606304-690.jpg?w=2000')] bg-cover text-sm text-white max-md:px-4 text-center h-[785px]">
        
       <form className="flex backdrop-blur-2xl w-full h-full flex-col items-center mt-30 text-black text-sm p-2">
            <p className="text-lg text-blue-600  font-medium pb-2 ">Contact Us</p>
            <p className="text-4xl font-bold text-slate-700 pb-4 ">Get Involved</p>
            <p className="text-sm text-gray-500 text-center pb-10 md:w-150 md:text-black">At our core, we believe that lasting change begins with compassion, collaboration, and community. Our NGO is dedicated to empowering individuals, uplifting marginalized voices, and driving meaningful progress where it’s needed most. Whether it’s through education, healthcare, environmental sustainability, or social justice, we work hand-in-hand with communities to create a brighter, more equitable future for all. Join us—and be the difference.</p>
            
            <div className="flex flex-col md:flex-row items-center gap-8 w-[350px] md:w-[700px]">
                <div className="w-full">
                    <label className="text-black/70 font-bold" htmlFor="name">Your Name</label>
                    <input className="h-12 p-2 mt-2 w-full border  border-black rounded outline-none focus:border-indigo-300" type="text" required />
                </div>
                <div className="w-full">
                    <label className="text-black/70 font-bold" htmlFor="name">Your Email</label>
                    <input className="h-12 p-2 mt-2 w-full border border-black rounded outline-none focus:border-indigo-300" type="email" required />
                </div>
            </div>
        
            <div className="mt-6 w-[350px] md:w-[700px]">
                <label className="text-black/70 font-bold" htmlFor="name">Message</label>
                <textarea className="w-full mt-2 p-2 h-40 border border-black rounded resize-none outline-none focus:border-indigo-300" required></textarea>
            </div>
        
            <button type="submit" className="mt-5 bg-indigo-600 text-white h-12 w-56 px-4 rounded active:scale-95 transition">Send Message</button>
        </form>
        </main>
        </section>
      
   
  )
}

export default VolFrom
