import {Link, Routes, Route} from "react-router-dom";
import Home from './Home'
import About from './About'
import Contact from './Contact'
import Skills from './Skills'
import Projects from './Projects'
import "./Navbar.css";

export default function Navbar(){
    return(
        <>                 
            <nav>
                <Link to="/">Home</Link>
                <Link to="/about">About</Link>
                <Link to="/contact">Contact</Link>
                <Link to="/skills">Skills</Link>
                <Link to="/projects">Projects & Problem Solving</Link>
                
            </nav>

            <Routes>


               <Route path="/" element={<Home/>}/>
               <Route path="/about" element={<About/>}/>
               <Route path="/contact" element={<Contact/>}/>
               <Route path="/skills" element={<Skills/>}/>
                <Route path="/projects" element={<Projects/>}/>
               
            </Routes>
            
        </>
    );
}