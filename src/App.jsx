import { useState, useEffect, useRef } from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import TrustedBy from './components/TrustedBy.jsx';
import Services from './components/Services.jsx';
import OurWork from './components/OurWork.jsx';
import Teams from './components/Teams.jsx';
import ContactUs from './components/ContactUs.jsx';
import{Toaster} from 'react-hot-toast';
import Footer from './components/Footer.jsx';
import './index.css';

function App() {
  const outlinref = useRef(null);
const dotref = useRef(null);

  const [theme, setTheme] = useState(localStorage.getItem('theme') ? localStorage.
  getItem('theme') : 'light');
 
//refs for outline and dot

const mouse = useRef({ x: 0, y: 0 });
const position = useRef({ x: 0, y: 0 });


useEffect(() => {
    const handleMouseMove = (e) => {
        mouse.current.x = e.clientX;
        mouse.current.y = e.clientY;
    } 
    window.addEventListener('mousemove', handleMouseMove);

    const animate = () => {
        position.current.x += (mouse.current.x - position.current.x) * 0.1;
        position.current.y += (mouse.current.y - position.current.y) * 0.1;
        if (outlinref.current && dotref.current) {
           
    dotref.current.style.transform = `translate3d(${mouse.current.x - 6}px, ${mouse.current.y - 6}px, 0)`;
outlinref.current.style.transform = `translate3d(${position.current.x - 20}px, ${position.current.y - 20}px, 0)`;

        }
        requestAnimationFrame(animate);
    };
    animate();

    return () => {
        window.removeEventListener('mousemove', handleMouseMove);
    }
}, []);



  return (
    <div className='dark:bg-black relative'>
      <Toaster/>
        <Navbar theme={theme} setTheme={setTheme} />

        <Hero/>
        <TrustedBy/>
        <Services/>
        <OurWork/>
        <Teams/>
        <ContactUs/>
        <Footer theme={theme} />



        <div ref={outlinref} className='fixed top-0 left-0 h-10 w-10 rounded-full
        border border-primary pointer-events-none z-[9999]' style={{transition:'transform 0.1s ease-out'}}>

        </div>

       <div ref={dotref} className='fixed top-0 left-0 h-3 w-3 rounded-full
bg-[#5044E5] pointer-events-none z-[9999]'></div>

      </div>


  );
}

export default App;
