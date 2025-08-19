
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import PracticeAreas from './components/PracticeAreas';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="bg-primary text-slate antialiased">
      <Header />
      <main className="container mx-auto px-6 md:px-12 lg:px-20">
        <Hero />
        <About />
        <PracticeAreas />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default App;
