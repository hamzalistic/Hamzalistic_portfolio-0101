import side1 from '../images/side1.png'
import side2 from '../images/side2.png'
import side3 from '../images/side3.png'
import side4 from '../images/side4.png'
import Contact from './Contact'
function Project(){
      const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
    return(
         <div data-aos="fade-up" className="w-full px-3 m-auto bg-white mb-5">
           
    
            <div className="flex flex-col sm:flex-row md:flex-col mb-5 lg:flex-row justify-between gap-1 flex-wrap ">
                
             <div data-aos="fade-up" className="w-full shadow-4xl text-center pt-5">
                <h1 className="text-center text-black text-3xl mb-3">Featured Projects</h1>
                <p className="mb-4 text-gray-500">A collection of work that showcases my skills and passion of r creating beautiful, <br /> functional Designs.</p>
             </div>
       
            </div>
            <div data-aos="fade-right" className="flex flex-col sm:flex-row md:flex-row flex-wrap lg:flex-row justify-between gap-1   ">

             <div data-aos="fade-up" className="w-full sm:w-[30%] md:w-[30%] shadow-4xl  h-auto bg-white shadow-xl rounded-xl">
                <img src={side2} alt="Author" className="w-full rounded-xl" />
                <p className="text-blue-600 text-sm px-4 mt-3 mb-3">Branding</p>
                <p className="text-gray-500 px-4 text-sm mt-3 mb-3">Coplete rebrading for a teach startup, including logo design, color palette, and brand guidelines.</p>
             </div>
             <div data-aos="fade-up" className="w-full sm:w-[30%] md:w-[30%] shadow-4xl  h-auto bg-white shadow-xl rounded-xl">
                <img src={side2} alt="Author" className="w-full rounded-xl" />
                <p className="text-blue-600 text-sm px-4 mt-3 mb-3">Web Development</p>
                <p className="text-gray-500 px-4 text-sm mt-3 mb-3">Responsive e-commerce platform with modern UI and seamless checkout experience</p>
             </div>
             <div data-aos="fade-up"  className="w-full sm:w-[30%] md:w-[30%] shadow-4xl  h-auto bg-white shadow-xl rounded-xl">
                <img src={side3} alt="Author" className="w-full rounded-xl" />
                <p className="text-blue-600 text-sm px-4 mt-3 mb-3">UI/UX Design</p>
                <p className="text-gray-500 px-4 text-sm mt-3 mb-3">User-centered mobile application interfacewith intuitive naviation and clean aesthetics.  </p>
             </div>
             <div data-aos="fade-up" className="w-full sm:w-[30%] md:w-[30%] md:hidden shadow-4xl  h-auto bg-white shadow-xl rounded-xl mt-4">
                <img src={side4} alt="Author" className="w-full rounded-xl" />
                <p className="text-blue-600 text-sm px-4 mt-3 mb-3">Marketing</p>
                <p className="text-gray-500 px-4 text-sm mt-3 mb-5">Strategic digital marketing campaing with cohesivevisual assets across multiple platforms.</p>
             </div>
            
          
            </div>
              
         
         </div>
    );
}
export default Project;