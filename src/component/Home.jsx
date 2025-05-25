import Project from "./Project";
import About from "./About";
import Contact from "./Contact";
import Footer from "./footer";
import Footer1 from "./footer2"
import { Link } from "react-router-dom";


function Home(){
    return(
         <>
          <div data-aos="fade-up" className="container-fluid mx-auto p-4">
            <div className="flex flex-col sm:flex-row md:flex-row lg:flex-row gap-3 shadow mb-5">
                <div className="w-full  p-3 h-[500px] bg-white">
                     <p className="mb-5 text-5xl sm:text-7xl lg:text-7xl md:text-6xl  font-bold text-blue-500 text-center">
                        <span data-aos="fade-up"  className="text-black font-bold">Hello, I'm</span> Hamza
                         <span data-aos="fade-down"  className="text-black font-bold"> Creative Designer & </span>
                          Developer  
                     </p>
                
                     <p data-aos="fade-right"  className="text-start text-black font-normal text-gray-500"> I create beautiful digital experiences 
                        that merge form <br /> and function, elevating 
                        brands through thoughtful design.</p>

                      <div data-aos="fade-right" className="w-full text-black mt-5 ">
                      
                       <Link className="w-full  sm:w-[200px] md:w-[200px] text-2xl mt-5 rounded-xl bg-black text-white hover:bg-gray-100 px-9 py-2 hover:text-black"  to="/contact">View Project</Link>
                       <Link className="w-full sm:w-[200px] md:w-[200px] text-2xl mt-5 mx-2 border rounded-xl bg-gray-100 hover:bg-red-100 text-black hover:bg-gray-100 px-9 py-2 hover:text-black"  to="https://docs.google.com/forms/d/e/1FAIpQLSfXShbwWvNsbi1nSP0Sg2PUqtykkWk-9894fN7l-yspf4nenQ/viewform?usp=sharing&ouid=111824088442149805142">Contact</Link>
                      </div>
                    </div>{/* first div last DIV */}   

                 <div  className="w-full sm:w-1/2  h-[500px] mt-5">
                 <div className="w-full shadow-xl flex flex-col justify-end sm:w-[100%] md:w-[90%] p-4 lg:w-[95%] bg-blue-500 mx-4 h-full m-auto rounded-xl">
                       <div className="bg-white rounded-xl w-full bg-white h-[100px]">
                        <div classNam="bg-red-500 text-center text-black px-3 font-mono">
                      <h3 className="px-4 text-bold mt-4">Available for freelance work</h3>
                      <p className="px-4 text-sm text-gray-500 mt-3">currently accepting new projects for 2025</p>
                      </div>
                    </div>
                 </div>
                    </div>{/* SECOND div last DIV */}
            </div>
   
          </div>
          <Project/>
          <About/>
          <Contact/>
          <Footer/>
          <Footer1/>
         </>
    );
}
export default Home;