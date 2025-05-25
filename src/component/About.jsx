import listic1 from '../images/listic1.jpeg'
import { FaDownload } from "react-icons/fa6";
import Footer from "./footer";
import Footer1 from "./footer2"
function About(){
    
    return(
            <div data-aos="fade-right" className="w-full shadow-xl border mt-5 px-3 mb-5 pb-5 pt-5 bg-white">
                 <div className=" container mx-auto mb-3 text-center pt-4 pb-3 flex justify-center items-center w-full">
               <h1 class="text-4xl text-center">ABOUT ME</h1>
            </div>
                <div className="flex flex-col sm:flex-row md:flex-row lg:flex-row pt-5 px-4 m-auto rounded-full">
                    <div className="w-full sm:w-[30%] h-screen rounded-lx px-3 ">
                    <img src={listic1} alt="author" className="w-full lg:w-full rounded-2xl p-3"/>
                    </div>
                    <div className="w-full sm:w-[65%]  rounded-lx px-3 bg-white">
                  
                      <p className='text-gray-500 pt-3'>I'm a passionate designer and developer with over 6 years 
                        of experience creating digital experiences that users love. My 
                        approach combines creative design thinking with technical expertise 
                        to build solutions that are both beautiful and functional.

                        When I'm not designing or coding, you can find me exploring new 
                        coffee shops, hiking trails,
                        or experimenting with photography. I believe that drawing 
                        inspiration from diverse experiences leads to more innovative
                        and thoughtful work.
                        </p>

                         <p className="text-2xl mt-2 mb-2">Skills & Expertise</p>
                         <button className="bg-gray-300 m-1 text-black px-2 px-5 py-2 text-center rounded-full">UI/UX Design</button>
                         <button className="bg-gray-300 m-1 text-black px-2 px-5 py-2 text-center rounded-full">Brand Strategy</button>
                         <button className="bg-gray-300 m-1 text-black px-2 px-5 py-2 text-center rounded-full">Web Development</button>
                         <button className="bg-gray-300 m-1 text-black px-2 px-5 py-2 text-center rounded-full">Mobile Design</button>
                         <button className="bg-gray-300 m-1 text-black px-2 px-5 py-2 text-center rounded-full">Prototyping</button>
                         <button className="bg-gray-300 m-1 text-black px-2 px-5 py-2 text-center rounded-full">User Research</button>
                        <button className="bg-gray-300  m-1 text-black px-2 px-5 py-2 text-center rounded-full">React</button>
                        <button className="bg-gray-300  m-1 text-black px-2 px-5 py-2 text-center rounded-full">Figma</button><br /> <br />
                        <button className="bg-black  mt-1 flex flex-row justify-between  mb-5 text-white px-3 py-3 px-5 py-2 text-center rounded-full mt-4"><a href="/HAMZA YAKUBU CV.pdf"><span className=""><FaDownload/></span>Download Resume</a></button>
                    </div>
                </div>
                  
            </div>
    );
}
export default About; 