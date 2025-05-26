
import React, { useState } from 'react'
import { Link } from "react-router-dom"
import { RxDropdownMenu } from "react-icons/rx"




function Navbar(){
     const [isOpen, setIsOpen] = useState(false);
    return(
        <>
<nav className=" nav bg-gray-800">
  <div className="mx-auto max-w-7xl px-2 sm:px-6 lg:px-8">
    <div className="relative flex h-16 items-center justify-between">
      <div className="absolute inset-y-0 left-0 flex items-center sm:hidden">
        <button
  onClick={() => setIsOpen(!isOpen)}
  type="button"
  className="relative inline-flex items-center justify-center rounded-md p-2 text-red-500 bg-white hover:bg-white hover:text-white focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
> <RxDropdownMenu className="text-3xl text-black"/>
  <svg className={`${isOpen ? 'hidden' : 'block'} size-6`} />
  <svg className={`${isOpen ? 'block' : 'hidden'} size-6`} />
</button>

      </div>

      <div className="flex flex-1 items-center justify-center sm:items-stretch sm:justify-start">
        <div className="flex shrink-0 items-center">
          <img className="h-8 w-auto text-white rounded-xl" src="C:/Users/HAMZALISTIC/Desktop/myAPP/public/Author .jpg" alt="Your Company" />
        </div>
        <div className="hidden sm:ml-6 sm:block">
          <div className="flex space-x-4">
            <Link to="/" className="rounded-md  px-3 py-2 text-sm font-medium hover:bg-gray-700 text-white">Home</Link>
            <Link to="/Project" className="rounded-md text-white px-3 py-2 text-sm font-medium  hover:bg-gray-700 hover:text-white">Project</Link>
            <Link to="/About" className="rounded-md text-white px-3 py-2 text-sm font-medium hover:bg-gray-700 hover:text-white">About</Link>
            <Link to="/Contact" className="rounded-md text-white px-3 py-2 text-sm font-medium hover:bg-gray-700 hover:text-white">Contact</Link>
          </div>
        </div>
      </div>
    </div>
  </div>

  {/* Mobile Menu */}
   {isOpen && (
  <div className="sm:hidden" id="mobile-menu">
    <div className="space-y-1 px-2 pb-3 pt-2">
      <Link to="/" className="block rounded-md bg-gray-900 px-3 py-2 text-base font-medium text-white bg-gray-700 hover:text-white ">HOME</Link>
      <Link to="/Project" className="block rounded-md px-3 py-2 text-base font-medium text-gray-300 hover:bg-gray-700 hover:text-white">Project</Link>
      <Link to="/About" className="block rounded-md px-3 py-2 text-base font-medium text-gray-300 hover:bg-gray-700 hover:text-white">About</Link>
      <Link to="/Contact" className="block rounded-md px-3 py-2 text-base font-medium text-gray-300 hover:bg-gray-700 hover:text-white">Contact</Link>
    </div>
  </div>
   )}

</nav>

        </>

    );
}
export default Navbar;