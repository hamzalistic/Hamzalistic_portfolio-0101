import {Link} from 'react-router-dom'
function Footer(){
    return(
         <div className="w-full px-4 bg-white">
            <div className="flex flex-col sm:flex-row md:flex-row lg:flex-row mt-5 mb-5">
                <div className="w-[70%] h-[200px]flex flex-col  justify-center items-center pt-5">
                  <h1 className="text-4xl">Portfolio</h1>
                  <p>Creating beautiful digital experiences.</p>
                </div>
                <div    className="w-[30%]  h-[300px] flex  flex-col justify-center items-center">
                    <h1>NAVIGATION</h1>
                        <Link to="/" className="rounded-xl px-3 bg-white shodow-xl mt-1 mb-1 border">Home</Link>
                        <Link to="/Project" className="rounded-xl px-3 bg-white shodow-xl mt-1 mb-1 border">Project</Link>
                        <Link to="/About" className="rounded-xl px-3 bg-white shodow-xl mt-1 mb-1 border">About</Link>
                        <Link to="/Contact" className="rounded-xl px-3 bg-white shodow-xl mt-1 mb-1 border">Contact</Link>
                </div>
                <div className="w-[30%]  h-[300px] flex  flex-col justify-center items-center">
                    <h1>CONNECT</h1>
                        <Link to="/" className="rounded-xl px-3 bg-white shodow-xl mt-1 mb-1 ">Linkedlin</Link>
                        <Link to="/Project" className="rounded-xl px-3 bg-white shodow-xl mt-1 mb-1">Instagram</Link>
                        <Link to="/About" className="rounded-xl px-3 bg-white shodow-xl mt-1 mb-1 ">Twitter</Link>
                        <Link to="/Contact" className="rounded-xl px-3 bg-white shodow-xl mt-1 mb-1 ">Github</Link>
                </div>
            </div>
         </div>
    )
}
export default Footer;