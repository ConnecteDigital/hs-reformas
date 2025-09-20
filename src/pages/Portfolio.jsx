import React, { useEffect, useRef, useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

// Importar imagens
const projeto1 = '/assets/reforma_residencia_1.jpg';
const projeto2 = '/assets/alvenaria_construcao_2.jpg';
const projeto3 = '/assets/banheiro_revestimento_1.jpg';
const projeto4 = '/assets/forro_gesso_1.jpg';
const projeto5 = '/assets/gesso_3d_1.jpg';
const projeto6 = '/assets/acabamento_design_1.jpg';
const projeto7 = '/assets/acabamento_design_2.jpg';
const projeto8 = '/assets/laje_construcao_1.jpg';

const Portfolio = () => {
  const [filter, setFilter] = useState('todos');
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

  const projects = [
    {
      id: 1,
      title: "Reforma Completa de Residência",
      category: "reforma",
      image: projeto1,
      description: "Reforma completa incluindo sala, cozinha e quartos com acabamento moderno."
    },
    {
      id: 2,
      title: "Construção de Laje",
      category: "construcao",
      image: projeto8,
      description: "Construção de laje para ampliação residencial com estrutura reforçada."
    },
    {
      id: 3,
      title: "Reforma de Banheiro",
      category: "reforma",
      image: projeto3,
      description: "Reforma completa de banheiro com revestimentos modernos e acabamento premium."
    },
    {
      id: 4,
      title: "Forro de Gesso",
      category: "gesso",
      image: projeto4,
      description: "Instalação de forro de gesso com iluminação embutida e design moderno."
    },
    {
      id: 5,
      title: "Parede Decorativa 3D",
      category: "gesso",
      image: projeto5,
      description: "Aplicação de placas de gesso 3D para criar ambiente sofisticado."
    },
    {
      id: 6,
      title: "Acabamento Decorativo",
      category: "pintura",
      image: projeto6,
      description: "Acabamento com jardim vertical e elementos decorativos modernos."
    },
    {
      id: 7,
      title: "Parede de Tijolinho",
      category: "pintura",
      image: projeto7,
      description: "Aplicação de revestimento que imita tijolinho com acabamento industrial."
    },
    {
      id: 8,
      title: "Alvenaria Estrutural",
      category: "construcao",
      image: projeto2,
      description: "Construção de alvenaria estrutural para nova edificação."
    }
  ];

  const categories = [
    { id: 'todos', name: 'Todos os Projetos' },
    { id: 'reforma', name: 'Reformas' },
    { id: 'construcao', name: 'Construção' },
    { id: 'gesso', name: 'Gesso e Drywall' },
    { id: 'pintura', name: 'Pintura e Acabamento' }
  ];

  const filteredProjects = filter === 'todos' 
    ? projects 
    : projects.filter(project => project.category === filter);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-gray-900 to-gray-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center scroll-reveal" ref={addToRefs}>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Nosso <span className="text-yellow-400">Portfólio</span>
            </h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto">
              Conheça alguns dos nossos projetos realizados com excelência e dedicação
            </p>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-12 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4 scroll-reveal" ref={addToRefs}>
            {categories.map((category) => (
              <Button
                key={category.id}
                onClick={() => setFilter(category.id)}
                variant={filter === category.id ? "default" : "outline"}
                className={`px-6 py-2 rounded-full transition-all duration-300 ${
                  filter === category.id 
                    ? 'bg-yellow-500 hover:bg-yellow-600 text-black' 
                    : 'border-gray-300 hover:border-yellow-500 hover:text-yellow-600'
                }`}
              >
                {category.name}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <Card key={project.id} className="service-card scroll-reveal" ref={addToRefs}>
                <CardContent className="p-0">
                  <div className="relative h-64 overflow-hidden rounded-t-lg">
                    <img 
                      src={project.image} 
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-0 hover:bg-opacity-40 transition-all duration-300 flex items-center justify-center">
                      <div className="text-white opacity-0 hover:opacity-100 transition-opacity duration-300">
                        <p className="text-lg font-semibold">Ver Detalhes</p>
                      </div>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      {project.title}
                    </h3>
                    <p className="text-gray-600 mb-4">
                      {project.description}
                    </p>
                    <a
                      href={`https://wa.me/5511973987061?text=Olá! Vi o projeto ${project.title} no portfólio e gostaria de mais informações.`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-yellow-600 hover:text-yellow-700 font-medium"
                    >
                      Solicitar projeto similar →
                    </a>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-yellow-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 scroll-reveal" ref={addToRefs}>
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">
              Resultados que Impressionam
            </h2>
            <p className="text-xl text-black">
              Números que comprovam nossa experiência e qualidade
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: "500+", label: "Projetos Concluídos" },
              { number: "100%", label: "Clientes Satisfeitos" },
              { number: "5+", label: "Anos de Experiência" },
              { number: "50+", label: "Projetos por Mês" }
            ].map((stat, index) => (
              <div key={index} className="text-center scroll-reveal" ref={addToRefs}>
                <div className="text-4xl md:text-5xl font-bold text-black mb-2">
                  {stat.number}
                </div>
                <div className="text-lg text-black font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 scroll-reveal" ref={addToRefs}>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Do Projeto à Realidade
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Acompanhe como transformamos suas ideias em projetos reais
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Planejamento",
                description: "Análise detalhada do projeto, definição de materiais e cronograma de execução."
              },
              {
                title: "Execução",
                description: "Trabalho realizado por nossa equipe especializada com acompanhamento constante."
              },
              {
                title: "Entrega",
                description: "Projeto finalizado com qualidade garantida e cliente 100% satisfeito."
              }
            ].map((step, index) => (
              <Card key={index} className="text-center scroll-reveal" ref={addToRefs}>
                <CardContent className="p-8">
                  <div className="bg-yellow-500 text-black w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                    {index + 1}
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">
                    {step.title}
                  </h3>
                  <p className="text-gray-600">
                    {step.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <div className="scroll-reveal" ref={addToRefs}>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Gostou do Que Viu?
            </h2>
            <p className="text-xl mb-8">
              Entre em contato conosco e vamos transformar seu projeto em realidade
            </p>
            <a
              href="https://wa.me/5511973987061?text=Olá! Vi o portfólio de vocês e gostaria de solicitar um orçamento."
              target="_blank"
              rel="noopener noreferrer"
              className="bg-yellow-500 hover:bg-yellow-600 text-black px-8 py-4 rounded-lg font-bold text-lg transition-all duration-300 transform hover:scale-105 inline-block"
            >
              SOLICITAR ORÇAMENTO AGORA
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Portfolio;

