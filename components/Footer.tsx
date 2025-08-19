
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-secondary py-6">
      <div className="container mx-auto text-center text-slate">
        <p>&copy; {new Date().getFullYear()} Evair Duarte Matoso. Todos os direitos reservados.</p>
        <p className="text-sm mt-1">Desenvolvido com expertise e dedicação.</p>
      </div>
    </footer>
  );
};

export default Footer;
