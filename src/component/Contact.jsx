
import { FaLocationCrosshairs } from "react-icons/fa6";
import { FcSmartphoneTablet } from "react-icons/fc";
import { MdAttachEmail } from "react-icons/md";
import { FaSquareInstagram } from "react-icons/fa6";
import { FaFacebook } from "react-icons/fa6";
import { FaTwitterSquare } from "react-icons/fa";
import { IoLogoTiktok } from "react-icons/io5";
import { IoLogoYoutube } from "react-icons/io";
import Footer from "./footer";
import Footer1 from "./footer2"

function Contact(){
    return(
          <div data-aos="fade-up" className="w-full bg-gray-100 m-auto pt-5 pb-5 px-3">
            <div className=" flex flex-col sm:flex-row md:flex-row gap-1 items-center lg:flex-row mt-5 mb-5">
                <div className="w-full sm:full flex justify-center items-center mx-12 my-4  h-[400px]  rounded-xl">
                    <form className="bg-white p-6 rounded-lg shadow-md w-full max-w-md ">
        <h2 className="text-2xl font-semibold text-center text-gray-800">Contact Us</h2>

        <div>
          <label className="block text-sm font-medium text-gray-700">Name</label>
          <input
            type="text"
            placeholder="Your name"
            className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Email</label>
          <input
            type="email"
            placeholder="you@example.com"
            className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Message</label>
          <textarea
            rows="4"
            placeholder="Type your message here..."
            className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          ></textarea>
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition"
        >
          Send Message
        </button>
      </form>
                </div>
                <div className="w-full sm:full mx-12 my-4   h-[400px] rounded-xl">
                    <div className="flex flex-col p-5 bg-white shadow h-[400px]  rounded-xl">
                        <div className="w-full px-4 text-2xl font-bold">Contact Information</div>
                        {/*first div */}
                        <div className="w-full  flex flex-row px-4 text-2xl mb-3">
                         <div className="flex justify-center items-center"><MdAttachEmail/></div>
                            <div className="leading-tight">
                                <span className="leading-tight px-4"style={{fontSize:"18px"}}>E-mail</span>
                                <p className="leading-tight px-4" style={{fontSize:"18px"}}>Hamzalistic93@gmail.com</p>
                            </div>
                        </div>
                          {/*first div */}
                        {/*second div */}
                        <div className="w-full  flex flex-row px-4 text-2xl mb-3">
                            <div className="flex justify-center items-center"><FcSmartphoneTablet/></div>
                            <div className="leading-tight">
                                <span className="leading-tight px-4"style={{fontSize:"18px"}}>Phone</span>
                                <p className="leading-tight px-4" style={{fontSize:"18px"}}>08066271064</p>
                            </div>
                        </div>
                          {/*third div */}
                        {/*first div */}
                        <div className="w-full  flex flex-row px-4 text-2xl mb-3">
                            <div className="flex justify-center items-center"><FaLocationCrosshairs/></div>
                            <div className="leading-tight">
                                <span className="leading-tight px-4"style={{fontSize:"18px"}}>Location</span>
                                <p className="leading-tight px-4" style={{fontSize:"18px"}}>Transcorp Hilton Abuja</p>
                            </div>
                        </div>
                          {/*first div */}
                        {/* footer element  div */}
                        <div className="w-full  flex flex-col px-4 text-2xl mb-3">
                            <h1 className="mb-3">Connect</h1>
                            <div className="">
                           
                                <button className="rounded-full bg-blue-100 p-2 mx-2 my-2" style={{fontSize:"18px"}} >< FaSquareInstagram/></button>
                                <button className="rounded-full bg-blue-100 p-2 mx-2 my-2" style={{fontSize:"18px"}} >< IoLogoYoutube/></button>
                                <button className="rounded-full bg-blue-100 p-2 mx-2 my-2" style={{fontSize:"18px"}} >< FaFacebook /></button>
                                <button className="rounded-full bg-blue-100 p-2 mx-2 my-2" style={{fontSize:"18px"}} >< FaTwitterSquare/></button>
                                <button className="rounded-full bg-blue-100 p-2 mx-2 my-2" style={{fontSize:"18px"}} >< IoLogoTiktok/></button>
                               
                            </div>
                           
                        </div>
                          {/*first div */}
           
                    </div>
                </div>
            </div>
           
          </div>
    );
}
export default Contact;