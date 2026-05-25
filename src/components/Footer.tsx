import React from 'react';
import { Link } from 'react-router-dom';
import { PawPrint, Facebook, Instagram, Phone, Mail, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <Link to="/" className="flex items-center space-x-2">
              <PawPrint className="h-8 w-8 text-secondary" />
              <span className="font-bold text-2xl tracking-tight">Quiron</span>
            </Link>
            <p className="text-gray-400 leading-relaxed">
              Cuidado especializado e humanizado para o seu pet em Ribeirão Pires. Excelência em medicina veterinária.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-primary transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-primary transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Links Rápidos</h4>
            <ul className="space-y-4 text-gray-400">
              <li><Link to="/" className="hover:text-secondary transition-colors">Home</Link></li>
              <li><Link to="/servicos" className="hover:text-secondary transition-colors">Serviços</Link></li>
              <li><Link to="/sobre-nos" className="hover:text-secondary transition-colors">Sobre Nós</Link></li>
              <li><Link to="/contato" className="hover:text-secondary transition-colors">Contato</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Serviços</h4>
            <ul className="space-y-4 text-gray-400">
              <li>Consultas Geral</li>
              <li>Vacinação</li>
              <li>Cirurgias</li>
              <li>Exames Laboratoriais</li>
              <li>Odontologia</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Contato</h4>
            <ul className="space-y-4 text-gray-400">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-secondary flex-shrink-0" />
                <span>Av. Pref. Valdírio Prisco, 310 - Ribeirão Pires, SP</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-secondary flex-shrink-0" />
                <span>(11) 4829-4100</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-secondary flex-shrink-0" />
                <span>contato@quironvet.com.br</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-800 text-center text-gray-500 text-sm">
          <p>© {new Date().getFullYear()} Quiron Clínica Veterinária. Todos os direitos reservados. Desenvolvido com ❤️ para pets.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;