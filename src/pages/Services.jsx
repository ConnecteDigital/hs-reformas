import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { 
  Home as HomeIcon, 
  Hammer, 
  PaintBucket, 
  Wrench,
  CheckCircle,
  ArrowRight,
  MessageCircle,
  Zap,
  Palette,
  Building,
  Settings
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

const Services = () => {
  const scrollRevealRef = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
          }
        });
      },
      { threshold: 0.1 }
    );

    scrollRevealRef.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const addToRefs = (el) => {
    if (el && !scrollRevealRef.current.includes(el)) {
      scrollRevealRef.current.push(el);
    }
  };

  const services = [
    {
      icon: <HomeIcon className="w-12 h-12" />,
      title: "Reformas Residenciais Completas",
      description: "Transformação completa de residências com planejamento e execução profissional.",
      features: [
        "Projeto personalizado",
        "Acompanhamento técnico",
        "Materiais de qualidade",
        "Prazo garantido"
      ],
      image: "/assets/service_card_5.png"
    },
    {
      icon: <Hammer className="w-12 h-12" />,
      title: "Alvenaria e Construção",
      description: "Serviços completos de alvenaria estrutural e de vedação com acabamento perfeito.",
      features: [
        "Alvenaria estrutural",
        "Muros e divisórias",
        "Fundações",
        "Lajes e vigas"
      ],
      image: "/assets/service_card_6.png"
    },
    {
      icon: <Building className="w-12 h-12" />,
      title: "Drywall e Forros",
      description: "Instalação de sistemas drywall para forros, divisórias e sancas decorativas.",
      features: [
        "Forros rebaixados",
        "Divisórias internas",
        "Sancas iluminadas",
        "Isolamento acústico"
      ],
      image: "/assets/service_card_7.png"
    },
    {
      icon: <PaintBucket className="w-12 h-12" />,
      title: "Pintura e Texturas",
      description: "Aplicação profissional de tintas, texturas e acabamentos especiais.",
      features: [
        "Pintura lisa e texturizada",
        "Grafiato e cimento queimado",
        "Preparação de superfícies",
        "Cores personalizadas"
      ],
      image: "/assets/service_card_8.png"
    },
    {
      icon: <Palette className="w-12 h-12" />,
      title: "Revestimentos e Pisos",
      description: "Instalação de pisos cerâmicos, porcelanatos e revestimentos diversos.",
      features: [
        "Nivelamento de contrapiso",
        "Instalação de cerâmicas",
        "Porcelanatos e laminados",
        "Rejuntamento profissional"
      ],
      image: "/assets/service_card_9.png"
    },
    {
      icon: <Wrench className="w-12 h-12" />,
      title: "Hidráulica e Instalações",
      description: "Instalações e reparos hidráulicos completos para residências e empresas.",
      features: [
        "Tubulações e conexões",
        "Reparos de vazamentos",
        "Instalação de louças",
        "Manutenção preventiva"
      ],
      image: "/assets/service_card_10.png"
    },
    {
      icon: <Zap className="w-12 h-12" />,
      title: "Elétrica Básica",
      description: "Serviços elétricos básicos e instalação de pontos de energia.",
      features: [
        "Instalação de tomadas",
        "Pontos de iluminação",
        "Troca de disjuntores",
        "Reparos básicos"
      ],
      image: "/assets/service_card_11.png"
    },
    {
      icon: <Settings className="w-12 h-12" />,
      title: "Manutenção Geral",
      description: "Serviços de manutenção e pequenos reparos residenciais e comerciais.",
      features: [
        "Reparos diversos",
        "Troca de fechaduras",
        "Consertos gerais",
        "Manutenção preventiva"
      ],
      image: "/assets/service_card_12.png"
    }
  ];

  const workProcess = [
    {
      step: "01",
      title: "Contato Inicial",
      description: "Entre em contato conosco via WhatsApp ou telefone para solicitar um orçamento"
    },
    {
      step: "02",
      title: "Visita Técnica",
      description: "Agendamos uma visita gratuita para avaliar o projeto e suas necessidades"
    },
    {
      step: "03",
      title: "Orçamento Detalhado",
      description: "Apresentamos um orçamento completo com materiais, mão de obra e prazos"
    },
    {
      step: "04",
      title: "Execução",
      description: "Iniciamos o trabalho com nossa equipe especializada e acompanhamento constante"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-gray-800 to-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 scroll-reveal" ref={addToRefs}>
            Nossos <span className="text-yellow-400">Serviços</span>
          </h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto scroll-reveal" ref={addToRefs}>
            Soluções completas em reformas e construção com qualidade garantida
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {services.map((service, index) => (
              <Card key={index} className="service-card scroll-reveal hover:shadow-xl transition-shadow duration-300" ref={addToRefs}>
                <CardContent className="p-0">
                  {/* Image Container */}
                  <div className="relative h-64 overflow-hidden rounded-t-lg">
                    <img 
                      src={service.image} 
                      alt={service.title}
                      className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                      onError={(e) => {
                        console.log('Erro ao carregar imagem:', e.target.src);
                        e.target.style.display = 'none';
                      }}
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
                      <div className="text-yellow-400">
                        {service.icon}
                      </div>
                    </div>
                  </div>
                  
                  {/* Content */}
                  <div className="p-6">
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">
                      {service.title}
                    </h3>
                    <p className="text-gray-600 mb-4">
                      {service.description}
                    </p>
                    
                    {/* Features List */}
                    <ul className="space-y-2 mb-6">
                      {service.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center space-x-2">
                          <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                          <span className="text-gray-700">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    
                    {/* CTA Button */}
                    <a
                      href="https://wa.me/5511973987061?text=Olá! Gostaria de solicitar um orçamento."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-yellow-500 hover:bg-yellow-600 text-black px-6 py-3 rounded-lg font-bold transition-colors inline-flex items-center space-x-2"
                    >
                      <MessageCircle size={20} />
                      <span>Solicitar Orçamento</span>
                    </a>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How We Work Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 scroll-reveal" ref={addToRefs}>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Como <span className="text-yellow-500">Trabalhamos</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Nosso processo é simples, transparente e focado na sua satisfação
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {workProcess.map((process, index) => (
              <div key={index} className="text-center scroll-reveal" ref={addToRefs}>
                <div className="bg-yellow-500 text-black w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  {process.step}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {process.title}
                </h3>
                <p className="text-gray-600">
                  {process.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-yellow-500">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <div className="scroll-reveal" ref={addToRefs}>
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-6">
              Precisa de Algum Desses Serviços?
            </h2>
            <p className="text-xl text-black mb-8">
              Entre em contato conosco agora mesmo e receba um orçamento gratuito
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://wa.me/5511973987061?text=Olá! Gostaria de solicitar um orçamento."
                target="_blank"
                rel="noopener noreferrer"
                className="bg-black hover:bg-gray-800 text-white px-8 py-4 rounded-lg font-bold text-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2"
              >
                <MessageCircle size={24} />
                <span>SOLICITAR ORÇAMENTO</span>
              </a>
              <Link
                to="/contato"
                className="border-2 border-black hover:bg-black hover:text-white px-8 py-4 rounded-lg font-bold text-lg transition-all duration-300 flex items-center justify-center space-x-2"
              >
                <span>FALE CONOSCO</span>
                <ArrowRight size={24} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;

