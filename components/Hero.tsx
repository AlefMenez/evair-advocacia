
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="inicio" className="min-h-screen flex items-center justify-center relative -mx-6 md:-mx-12 lg:-mx-20">
      <div 
        className="absolute left-1/2 top-0 -translate-x-1/2 w-full min-w-full h-full bg-no-repeat bg-cover bg-center md:bg-top" 
        style={{ backgroundImage: "url('/assets/fundo_previdenciaro.jpg')" }}
      ></div>
      <div className="absolute inset-0 bg-primary opacity-80"></div>
      <div className="relative text-center text-white px-4 z-10">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-light-slate mb-4">
          Defendendo Seus Direitos com Compromisso e Expertise
        </h1>
        <p className="text-lg md:text-xl text-slate max-w-3xl mx-auto mb-8">
          Advocacia especializada em Direito Previdenciário e Trabalhista, focada na efetivação da justiça social para cada cliente.
        </p>
        <a 
          href="#contato" 
          className="bg-accent text-primary font-bold py-3 px-8 rounded-md hover:bg-yellow-500 transition-all duration-300 transform hover:scale-105"
        >
          Entre em Contato
        </a>
      </div>
    </section>
  );
};

export default Hero;
