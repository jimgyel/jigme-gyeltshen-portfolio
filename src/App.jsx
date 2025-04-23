
import './App.css'
import React, { useState } from 'react';
import { Navbar } from './Components/NavBar';
import { LoadingScreen } from './Components/LoadingScreen';
import { MobileMenu } from './Components/MobileMenu';
import { Home } from './Components/section/Home';
import { About } from './Components/section/About';
import { Projects } from './Components/section/Projects';
import { Contact } from './Components/section/Contact';
import "./index.css"; 

function App() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  return(
  <> {!isLoaded &&<LoadingScreen onComplete={() => setIsLoaded(true)}/>} 
  <div className={`min-h-screen transition-opacity duration-700 ${
    isLoaded ? "opacity-100":"opacity-0"
    }bg-black text-gray-100`}
    >
    <Navbar menuOpen={menuOpen} setMenuOpen={setMenuOpen}/>
    <MobileMenu menuOpen={menuOpen} setMenuOpen={setMenuOpen}/>
    <Home />
    <About/>
    <Projects/>
    <Contact/>
    </div>
    </>
  );
}

export default App
