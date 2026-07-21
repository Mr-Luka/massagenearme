import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
// import Experience from './components/Experience';
import Addons from './components/Addons';
import About from './components/About';
import Contact from './components/Contact';
import Giftcard from './components/Giftcard'
import Footer from './components/Footer';

export default function App() {
  return (
    <div>
      <Navbar />
      <Hero />
      <Services />
      {/* <Experience /> */}
      <Addons />
      <About />
      <Contact />
      <Giftcard />
      <Footer />
    </div>
  );
}
