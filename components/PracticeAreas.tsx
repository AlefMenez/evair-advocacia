
import React from 'react';
import { GavelIcon, BriefcaseIcon } from './icons';

const PracticeAreas: React.FC = () => {
  const areas = [
    {
      icon: <GavelIcon className="w-10 h-10 text-accent mb-4" />,
      title: 'Direito Previdenciário',
      description: 'Sólida experiência em processos envolvendo o Instituto Nacional do Seguro Social (INSS), com profundo conhecimento dos benefícios previdenciários a ele vinculados.',
      services: ['Aposentadorias', 'Pensões por Morte', 'Auxílios', 'Revisão de Benefícios']
    },
    {
      icon: <BriefcaseIcon className="w-10 h-10 text-accent mb-4" />,
      title: 'Direito Trabalhista',
      description: 'Atuação em diversas demandas trabalhistas, com êxito integral em ações que versam sobre verbas rescisórias, jornada de trabalho, adicionais legais e direitos coletivos.',
      services: ['Reclamações Trabalhistas', 'Acidentes de Trabalho', 'Rescisão Contratual', 'Assédio Moral']
    }
  ];

  return (
    <section id="atuacao" className="py-20 md:py-32">
      <h2 className="text-3xl md:text-4xl font-serif font-bold text-light-slate text-center mb-12">
        Áreas de Atuação
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {areas.map((area, index) => (
          <div key={index} className="bg-secondary p-8 rounded-lg shadow-xl hover:shadow-2xl transition-shadow duration-300 transform hover:-translate-y-2">
            <div className="flex justify-center md:justify-start">{area.icon}</div>
            <h3 className="text-2xl font-bold font-serif text-light-slate mb-4 text-center md:text-left">{area.title}</h3>
            <p className="text-slate mb-6 text-center md:text-left">{area.description}</p>
            <ul className="space-y-2">
              {area.services.map((service, i) => (
                <li key={i} className="flex items-center text-slate">
                  <svg className="w-4 h-4 mr-2 text-accent flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                  {service}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default PracticeAreas;
