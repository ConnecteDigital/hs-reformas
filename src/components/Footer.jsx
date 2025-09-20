import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
const logo = '/assets/logo.jpg';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo e Descrição */}
          <div className="col-span-1 lg:col-span-2">
            <img src={logo} alt="HS Reformas & Manutenção" className="h-16 w-auto mb-4 bg-white p-2 rounded" />
            <p className="text-gray-300 mb-4 max-w-md">
              Especialistas em reformas residenciais e prediais. Oferecemos serviços de qualidade 
              com agilidade e profissionalismo para transformar seus projetos em realidade.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://wa.me/5511973987061"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-medium transition-colors"
              >
                WhatsApp
              </a>
              <a
                href="tel:11973987061"
                className="border border-gray-600 hover:border-yellow-500 text-white px-6 py-2 rounded-lg font-medium transition-colors"
              >
                Ligar Agora
              </a>
            </div>
          </div>

          {/* Links Rápidos */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Links Rápidos</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="text-gray-300 hover:text-yellow-400 transition-colors">Home</Link></li>
              <li><Link to="/sobre" className="text-gray-300 hover:text-yellow-400 transition-colors">Sobre Nós</Link></li>
              <li><Link to="/servicos" className="text-gray-300 hover:text-yellow-400 transition-colors">Serviços</Link></li>
              <li><Link to="/portfolio" className="text-gray-300 hover:text-yellow-400 transition-colors">Portfólio</Link></li>
              <li><Link to="/blog" className="text-gray-300 hover:text-yellow-400 transition-colors">Blog</Link></li>
              <li><Link to="/contato" className="text-gray-300 hover:text-yellow-400 transition-colors">Contato</Link></li>
            </ul>
          </div>

          {/* Contato */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contato</h3>
            <ul className="space-y-3">
              <li className="flex items-center space-x-3">
                <Phone size={18} className="text-yellow-400" />
                <span className="text-gray-300">(11) 97398-7061</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={18} className="text-yellow-400" />
                <span className="text-gray-300">contato@hsreformas.com.br</span>
              </li>
              <li className="flex items-center space-x-3">
                <MapPin size={18} className="text-yellow-400" />
                <span className="text-gray-300">São Paulo - SP</span>
              </li>
              <li className="flex items-center space-x-3">
                <Clock size={18} className="text-yellow-400" />
                <span className="text-gray-300">Seg-Sex: 8h às 18h</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400">
            © 2024 HS Reformas & Manutenção. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

