
import React from 'react';

const About: React.FC = () => {
  return (
    <section id="sobre" className="py-20 md:py-32">
      <div className="grid grid-cols-1 md:grid-cols-5 gap-12 items-center">
        <div className="md:col-span-2">
          <div className="relative w-full h-96 md:h-[500px] bg-secondary rounded-lg overflow-hidden group">
            <img 
              src="/assets/EVAIR.jpeg" 
              alt="Evair Duarte Matoso" 
              className="absolute inset-0 w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-primary opacity-20"></div>
          </div>
        </div>
        <div className="md:col-span-3">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-light-slate mb-6">
            Sobre Evair Duarte Matoso
          </h2>
          <div className="space-y-4 text-slate text-base md:text-lg leading-relaxed">
            <p>
              Evair Duarte Matoso é um profissional multifacetado de Mossoró, Rio Grande do Norte, com atuação destacada no cenário jurídico, especialmente nas áreas do Direito Previdenciário e Trabalhista.
            </p>
            <p>
              Graduado em Direito pela Universidade do Estado do Rio Grande do Norte (UERN) entre 2019 e 2024, Evair atualmente exerce a advocacia com registro na <span className="font-semibold text-accent">OAB/RN sob o número 23.054</span>.
            </p>
            <p>
              Sua jornada é marcada por uma postura técnica, comprometida e voltada à efetivação dos direitos sociais, atuando de forma ampla e estratégica em todas as fases processuais, desde a análise inicial até a condução de recursos em instâncias superiores.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
