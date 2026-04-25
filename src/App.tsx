import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Workflow from './components/Workflow';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen font-sans bg-white">
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Workflow />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
