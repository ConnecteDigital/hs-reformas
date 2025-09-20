import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { 
  Hammer, 
  Wrench, 
  PaintBucket, 
  Home as HomeIcon, 
  CheckCircle, 
  Star,
  ArrowRight,
  Phone,
  MessageCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

// Importar imagens para tags img
import serviceImage1 from '../assets/banheiro_revestimento_1.jpg';
import serviceImage2 from '../assets/obra_em_andamento_drywall_alvenaria_1.jpg';
import serviceImage3 from '../assets/portas_pintura_1.jpg';
import serviceImage4 from '../assets/hidraulica_1.jpg';
import heroBackground from '../assets/hero_background.png';
import heroBackgroundNew from '../assets/hero_background_new.png';

const Home = () => {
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
      icon: <HomeIcon className="w-8 h-8" />,
      title: "Reformas Residenciais",
      description: "Transformamos sua casa com qualidade e agilidade",
      image: serviceImage1
    },
    {
      icon: <Hammer className="w-8 h-8" />,
      title: "Alvenaria e Drywall",
      description: "Construção e divisórias com acabamento perfeito",
      image: serviceImage2
    },
    {
      icon: <PaintBucket className="w-8 h-8" />,
      title: "Pintura e Revestimentos",
      description: "Textura, grafiato e cimento queimado",
      image: serviceImage3
    },
    {
      icon: <Wrench className="w-8 h-8" />,
      title: "Hidráulica e Manutenção",
      description: "Reparos e instalações hidráulicas",
      image: serviceImage4
    }
  ];

  const differentials = [
    "Qualidade garantida em todos os serviços",
    "Equipe profissional e experiente",
    "Agilidade na execução dos projetos",
    "Atendimento personalizado",
    "Orçamento gratuito e sem compromisso",
    "Materiais de primeira qualidade"
  ];

  const testimonials = [
    {
      name: "Maria Silva",
      text: "Excelente trabalho! Reformaram minha cozinha com muito capricho e pontualidade.",
      rating: 5
    },
    {
      name: "João Santos",
      text: "Profissionais competentes e preço justo. Recomendo para qualquer tipo de reforma.",
      rating: 5
    },
    {
      name: "Ana Costa",
      text: "Fizeram a instalação do meu banheiro. Trabalho impecável e dentro do prazo.",
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section 
        className="relative min-h-screen flex items-center justify-center"
        style={{
          background: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url(${heroBackgroundNew}), linear-gradient(135deg, #1f2937 0%, #111827 50%, #000000 100%)`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        {/* Content */}
        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 scroll-reveal" ref={addToRefs}>
            Precisando <span className="text-yellow-400">Construir</span> ou <span className="text-yellow-400">Reformar</span>?
          </h1>
          <p className="text-xl md:text-2xl mb-8 scroll-reveal" ref={addToRefs}>
            Especialistas em reformas residenciais e prediais com qualidade, agilidade e preço justo
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center scroll-reveal" ref={addToRefs}>
            <a
              href="https://wa.me/5511973987061?text=Olá! Gostaria de solicitar um orçamento."
              target="_blank"
              rel="noopener noreferrer"
              className="bg-yellow-500 hover:bg-yellow-600 text-black px-8 py-4 rounded-lg font-bold text-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2"
            >
              <MessageCircle size={24} />
              <span>FAÇA UM ORÇAMENTO AGORA</span>
            </a>
            <a
              href="tel:11973987061"
              className="border-2 border-white hover:bg-white hover:text-black px-8 py-4 rounded-lg font-bold text-lg transition-all duration-300 flex items-center justify-center space-x-2"
            >
              <Phone size={24} />
              <span>LIGAR AGORA</span>
            </a>
          </div>
        </div>
      </section>
      {/* Services Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 scroll-reveal" ref={addToRefs}>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Nossos <span className="text-yellow-500">Serviços</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Oferecemos soluções completas para suas necessidades de construção e reforma
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Card 1 - Reformas Residenciais */}
            <Card className="service-card scroll-reveal hover:shadow-lg transition-shadow duration-300" ref={addToRefs}>
              <CardContent className="p-0">
                <div className="relative h-48 overflow-hidden rounded-t-lg">
                  <img 
                    src="/assets/service_card_1.png" 
                    alt="Reformas Residenciais"
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                    onError={(e) => {
                      console.log('Erro ao carregar imagem:', e.target.src);
                      e.target.style.display = 'none';
                    }}
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
                    <div className="text-yellow-400">
                      <HomeIcon className="w-12 h-12" />
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    Reformas Residenciais
                  </h3>
                  <p className="text-gray-600 mb-4">
                    Transformamos sua casa com qualidade e agilidade
                  </p>
                  <Link 
                    to="/servicos"
                    className="text-yellow-600 hover:text-yellow-700 font-medium flex items-center space-x-1 transition-colors"
                  >
                    <span>Saiba mais</span>
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </CardContent>
            </Card>

            {/* Card 2 - Alvenaria e Drywall */}
            <Card className="service-card scroll-reveal hover:shadow-lg transition-shadow duration-300" ref={addToRefs}>
              <CardContent className="p-0">
                <div className="relative h-48 overflow-hidden rounded-t-lg">
                  <img 
                    src="/assets/service_card_2.png" 
                    alt="Alvenaria e Drywall"
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                    onError={(e) => {
                      console.log('Erro ao carregar imagem:', e.target.src);
                      e.target.style.display = 'none';
                    }}
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
                    <div className="text-yellow-400">
                      <Hammer className="w-12 h-12" />
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    Alvenaria e Drywall
                  </h3>
                  <p className="text-gray-600 mb-4">
                    Construção e divisórias com acabamento perfeito
                  </p>
                  <Link 
                    to="/servicos"
                    className="text-yellow-600 hover:text-yellow-700 font-medium flex items-center space-x-1 transition-colors"
                  >
                    <span>Saiba mais</span>
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </CardContent>
            </Card>

            {/* Card 3 - Pintura e Revestimentos */}
            <Card className="service-card scroll-reveal hover:shadow-lg transition-shadow duration-300" ref={addToRefs}>
              <CardContent className="p-0">
                <div className="relative h-48 overflow-hidden rounded-t-lg">
                  <img 
                    src="/assets/service_card_3.png" 
                    alt="Pintura e Revestimentos"
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                    onError={(e) => {
                      console.log('Erro ao carregar imagem:', e.target.src);
                      e.target.style.display = 'none';
                    }}
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
                    <div className="text-yellow-400">
                      <PaintBucket className="w-12 h-12" />
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    Pintura e Revestimentos
                  </h3>
                  <p className="text-gray-600 mb-4">
                    Textura, grafiato e cimento queimado
                  </p>
                  <Link 
                    to="/servicos"
                    className="text-yellow-600 hover:text-yellow-700 font-medium flex items-center space-x-1 transition-colors"
                  >
                    <span>Saiba mais</span>
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </CardContent>
            </Card>

            {/* Card 4 - Hidráulica e Manutenção */}
            <Card className="service-card scroll-reveal hover:shadow-lg transition-shadow duration-300" ref={addToRefs}>
              <CardContent className="p-0">
                <div className="relative h-48 overflow-hidden rounded-t-lg">
                  <img 
                    src="/assets/service_card_4.png" 
                    alt="Hidráulica e Manutenção"
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                    onError={(e) => {
                      console.log('Erro ao carregar imagem:', e.target.src);
                      e.target.style.display = 'none';
                    }}
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
                    <div className="text-yellow-400">
                      <Wrench className="w-12 h-12" />
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    Hidráulica e Manutenção
                  </h3>
                  <p className="text-gray-600 mb-4">
                    Reparos e instalações hidráulicas
                  </p>
                  <Link 
                    to="/servicos"
                    className="text-yellow-600 hover:text-yellow-700 font-medium flex items-center space-x-1 transition-colors"
                  >
                    <span>Saiba mais</span>
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Differentials Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="scroll-reveal" ref={addToRefs}>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Por que escolher a <span className="text-yellow-600">HS Reformas</span>?
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                Somos uma empresa especializada em reformas e construção, comprometida em 
                oferecer serviços de excelência com foco na satisfação do cliente.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {differentials.map((differential, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">{differential}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="scroll-reveal" ref={addToRefs}>
              <img 
                src={serviceImage2} 
                alt="Equipe trabalhando"
                className="rounded-lg shadow-lg w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 scroll-reveal" ref={addToRefs}>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              O que nossos clientes dizem
            </h2>
            <p className="text-xl text-gray-600">
              Depoimentos reais de quem confia no nosso trabalho
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="scroll-reveal" ref={addToRefs}>
                <CardContent className="p-6">
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <p className="text-gray-600 mb-4 italic">
                    "{testimonial.text}"
                  </p>
                  <p className="font-semibold text-gray-900">
                    {testimonial.name}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-yellow-500">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <div className="scroll-reveal" ref={addToRefs}>
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-6">
              Pronto para começar seu projeto?
            </h2>
            <p className="text-xl text-black mb-8">
              Entre em contato conosco e receba um orçamento gratuito e personalizado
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

      {/* Blog Preview Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 scroll-reveal" ref={addToRefs}>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Dicas e <span className="text-yellow-600">Novidades</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Confira nossos artigos com dicas de reforma, manutenção e tendências
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {[
              {
                title: "Como Escolher o Piso Ideal para Sua Casa",
                excerpt: "Descubra os melhores tipos de piso para cada ambiente...",
                date: "15 Set 2025",
                image: serviceImage1
              },
              {
                title: "Drywall vs Alvenaria: Qual Escolher?",
                excerpt: "Compare as vantagens e desvantagens de cada método...",
                date: "10 Set 2025",
                image: serviceImage2
              },
              {
                title: "Tendências em Pintura para 2025",
                excerpt: "Conheça as cores e texturas que estão em alta...",
                date: "05 Set 2025",
                image: serviceImage3
              }
            ].map((post, index) => (
              <Card key={index} className="service-card scroll-reveal" ref={addToRefs}>
                <div className="relative h-48 overflow-hidden rounded-t-lg">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                  />
                </div>
                <CardContent className="p-6">
                  <div className="text-sm text-gray-500 mb-2">{post.date}</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 mb-4">
                    {post.excerpt}
                  </p>
                  <Link
                    to="/blog"
                    className="text-yellow-600 hover:text-yellow-700 font-medium flex items-center space-x-1"
                  >
                    <span>Ler mais</span>
                    <ArrowRight size={16} />
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center scroll-reveal" ref={addToRefs}>
            <Link
              to="/blog"
              className="bg-yellow-500 hover:bg-yellow-600 text-black px-8 py-3 rounded-lg font-bold transition-colors inline-flex items-center space-x-2"
            >
              <span>Ver Todos os Artigos</span>
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Portfolio Preview Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 scroll-reveal" ref={addToRefs}>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Nossos <span className="text-yellow-600">Projetos</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Veja alguns dos nossos trabalhos realizados com excelência
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {[
              {
                title: "Reforma Completa - Apartamento",
                category: "Reforma Residencial",
                image: serviceImage1
              },
              {
                title: "Construção de Laje",
                category: "Alvenaria",
                image: serviceImage2
              },
              {
                title: "Pintura e Acabamento",
                category: "Pintura",
                image: serviceImage3
              },
              {
                title: "Instalação Hidráulica",
                category: "Hidráulica",
                image: serviceImage4
              },
              {
                title: "Divisória Drywall",
                category: "Drywall",
                image: serviceImage2
              },
              {
                title: "Banheiro Completo",
                category: "Reforma",
                image: serviceImage1
              }
            ].map((project, index) => (
              <Card key={index} className="service-card scroll-reveal" ref={addToRefs}>
                <div className="relative h-48 overflow-hidden rounded-t-lg">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-yellow-500 text-black px-3 py-1 rounded-full text-sm font-medium">
                      {project.category}
                    </span>
                  </div>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {project.title}
                  </h3>
                  <a
                    href={`https://wa.me/5511973987061?text=Olá! Vi o projeto ${project.title} e gostaria de mais informações.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-yellow-600 hover:text-yellow-700 font-medium flex items-center space-x-1"
                  >
                    <span>Solicitar projeto similar</span>
                    <ArrowRight size={16} />
                  </a>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center scroll-reveal" ref={addToRefs}>
            <Link
              to="/portfolio"
              className="bg-yellow-500 hover:bg-yellow-600 text-black px-8 py-3 rounded-lg font-bold transition-colors inline-flex items-center space-x-2"
            >
              <span>Ver Portfólio Completo</span>
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

