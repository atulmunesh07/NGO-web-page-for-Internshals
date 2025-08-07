import React, { useState } from 'react'
import { MdOutlineMenuBook } from "react-icons/md";
import { AiOutlineClose } from "react-icons/ai";
import { Link } from 'react-router-dom';

function NavBar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [iselect,setIsSelect] = useState(null)

    const nav = [{ lebleID: "Home", path: "/home" }, { lebleID: "About US", path: "/about" }, { lebleID: "Form",path:"/form" }]


    return (
        <div>
            <nav className="flex bg-amber-700 -2xl items-center fixed justify-between w-full md:px-16 lg:px-24 xl:px-32 py-4 z-10 p-6">


                {/* Navigation Menu */}
                <div
                    id="menu"
                    className={`max-md:absolute max-md:bg-black/50 max-md:h-[785px] ${menuOpen ? "max-md:w-full" : "max-md:w-0"
                        } max-md:overflow-hidden max-md:transition-[width] max-md:duration-300 max-md:top-0 max-md:left-0 max-md:flex-col max-md:justify-center max-md:text-lg max-md:backdrop-blur flex items-center gap-8 font-medium`}
                >
                  {Object.entries(nav).map(([keys,items])=>(<div>
                    <Link key={keys} to={items.path}
                     onClick={()=>setIsSelect(keys)}
                    >
                   <div 
                  
                   className={`border px-4 py-2 rounded font-black ${iselect===keys ? " bg-amber-200 text-black border-none" : "bg-transparent text-white"}`}>
                    <span>{items.lebleID}
                        </span>
                        </div> 
                    
                    </Link>

                  </div>))}
                    <button
                        aria-label="close menu"
                        className="size-6 md:hidden"
                        onClick={() => setMenuOpen(false)}
                    >
                        <AiOutlineClose className='text-white h-5 w-5' />

                    </button>
                </div>

                {/* Get Started Button */}
                <button className="max-md:hidden px-6 py-2 bg-white text-black hover:bg-gray-200 transition active:scale-95 rounded-full border border-gray-600">
                    Get Started
                </button>

                {/* Hamburger Icon */}
                <button
                    aria-label="menu burger"
                    className=" md:hidden pr-6 "
                    onClick={() => setMenuOpen(true)}
                >
                    <MdOutlineMenuBook className='text-white h-10 w-10 ' />

                </button>
            </nav>

        </div>
    )
}

export default NavBar
