import Navbar from "./component/Navbar";
import Home from "./component/Home";
import Contact from "./component/Contact";
import Project from "./component/Project";
import About from "./component/About";


import {  Routes, Route,  } from "react-router-dom";
function App(){
  return(

        <>
          <Navbar/>
         <Routes>
        
          <Route path="/" element={<Home />} />
          <Route path="/Project" element={<Project />} />
          <Route path="/About" element={<About />} />
          <Route path="/Contact" element={<Contact />} />
        </Routes>

  
        </>
   
  )
}
export default App;