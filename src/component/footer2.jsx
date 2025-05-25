function Footer1(){
        const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
    return(
         <div  className="w-full sm:flex-row justify-between bg-gray-100">
            <div className="container px-4 m-auto">
                <div className="flex flex-col sm:flex-row md:flex-row justify-between">
                    <div className=" p-4 "><p className="text-base md:text-lg lg:text-xl">@ 2025 Portfiolio, All rights reserves</p></div>
                    <div className=" p-4 "><p className="text-base md:text-lg lg:text-xl">Design by Hamza Yakubu</p></div>
                </div>
          </div>
          <button onClick={scrollToTop} className="fixed bottom-5 right-5 bg-blue-600 text-white p-3 rounded-full shadow-lg hover:bg-blue-700 transition"> ↑ Top
             </button>
          </div>
    );
}
export default Footer1