
import React from 'react';

const Contact: React.FC = () => {
  return (
    <section id="contato" className="py-20 md:py-32">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-light-slate">
          Fale Conosco
        </h2>
        <p className="text-slate mt-2 max-w-2xl mx-auto">
          Pronto para te ajudar a garantir seus direitos. Envie sua mensagem ou entre em contato pelos canais abaixo.
        </p>
      </div>
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-secondary p-8 rounded-lg">
           <h3 className="text-2xl font-bold font-serif text-light-slate mb-6">Informações de Contato</h3>
           <div className="space-y-4 text-slate">
                <p className="flex items-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3 text-accent" viewBox="0 0 20 20" fill="currentColor"><path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" /><path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" /></svg>
                    <span>contato@evairmatoso.adv.br</span>
                </p>
                <p className="flex items-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3 text-accent" viewBox="0 0 20 20" fill="currentColor"><path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" /></svg>
                    <span>(84) 99999-9999</span>
                </p>
                 <p className="flex items-start">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3 text-accent mt-1 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" /></svg>
                    <span>Mossoró, Rio Grande do Norte</span>
                </p>
           </div>
        </div>
        <form className="space-y-4">
          <div>
            <label htmlFor="name" className="sr-only">Nome</label>
            <input type="text" id="name" placeholder="Seu Nome" className="w-full bg-secondary text-light-slate placeholder-slate p-3 rounded-md border border-primary focus:outline-none focus:ring-2 focus:ring-accent" />
          </div>
          <div>
            <label htmlFor="email" className="sr-only">Email</label>
            <input type="email" id="email" placeholder="Seu Email" className="w-full bg-secondary text-light-slate placeholder-slate p-3 rounded-md border border-primary focus:outline-none focus:ring-2 focus:ring-accent" />
          </div>
          <div>
            <label htmlFor="message" className="sr-only">Mensagem</label>
            <textarea id="message" rows={5} placeholder="Sua Mensagem" className="w-full bg-secondary text-light-slate placeholder-slate p-3 rounded-md border border-primary focus:outline-none focus:ring-2 focus:ring-accent"></textarea>
          </div>
          <button type="submit" className="w-full bg-accent text-primary font-bold py-3 px-6 rounded-md hover:bg-yellow-500 transition-colors duration-300">
            Enviar Mensagem
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
