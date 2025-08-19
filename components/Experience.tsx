
import React from 'react';
import { BookOpenIcon, UsersIcon, GlobeIcon } from './icons';

const Experience: React.FC = () => {
    const trajectory = [
        {
            icon: <BookOpenIcon className="w-8 h-8 text-accent" />,
            title: "Formação Acadêmica e Jurídica",
            description: "Graduado pela UERN, com participação ativa em congressos e publicações acadêmicas, incluindo um artigo sobre os desafios do home office."
        },
        {
            icon: <UsersIcon className="w-8 h-8 text-accent" />,
            title: "Atuação Profissional",
            description: "Advogado associado ao escritório Galliza Advogados e Associados, atuando de forma estratégica em todas as fases processuais."
        },
        {
            icon: <GlobeIcon className="w-8 h-8 text-accent" />,
            title: "Presença Relevante",
            description: "Atuação concentrada no Rio Grande do Norte, com presença processual significativa também nos estados do Pará e da Bahia."
        }
    ];

  return (
    <section id="trajetoria" className="py-20 md:py-32 bg-secondary -mx-6 md:-mx-12 lg:-mx-20 px-6 md:px-12 lg:px-20">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-light-slate">
          Trajetória e Compromisso
        </h2>
        <p className="text-slate mt-2 max-w-2xl mx-auto">Uma jornada dedicada à excelência acadêmica e à defesa incansável dos direitos sociais.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {trajectory.map((item, index) => (
            <div key={index} className="bg-primary p-6 rounded-lg text-center transform transition duration-500 hover:scale-105">
                <div className="flex items-center justify-center w-16 h-16 rounded-full bg-secondary mx-auto mb-4">
                    {item.icon}
                </div>
                <h3 className="text-xl font-bold font-serif text-light-slate mb-2">{item.title}</h3>
                <p className="text-slate">{item.description}</p>
            </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
