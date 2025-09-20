import React, { useEffect, useRef } from 'react';
import { CheckCircle, Users, Award, Clock, Target } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

// Importar imagens
import teamImage from '../assets/reforma_residencia_1.jpg';
import workImage from '../assets/alvenaria_construcao_2.jpg';

const About = () => {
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

  const values = [
    {
      icon: <Award className="w-8 h-8" />,
      title: "Qualidade",
      description: "Utilizamos apenas materiais de primeira linha e técnicas comprovadas para garantir a durabilidade e excelência em cada projeto."
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: "Agilidade",
      description: "Cumprimos rigorosamente os prazos estabelecidos, respeitando o cronograma acordado com nossos clientes."
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Profissionalismo",
      description: "Nossa equipe é formada por profissionais qualificados e experientes, sempre prontos para oferecer o melhor atendimento."
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: "Foco no Cliente",
      description: "Cada projeto é único e tratado com atenção especial, sempre buscando superar as expectativas dos nossos clientes."
    }
  ];

  const stats = [
    { number: "500+", label: "Projetos Concluídos" },
    { number: "5+", label: "Anos de Experiência" },
    { number: "100%", label: "Clientes Satisfeitos" },
    { number: "24h", label: "Suporte Disponível" }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-gray-900 to-gray-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center scroll-reveal" ref={addToRefs}>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Sobre a <span className="text-yellow-400">HS Reformas & Manutenção</span>
            </h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto">
              Transformando espaços e realizando sonhos há mais de 5 anos no mercado de reformas e construção
            </p>
          </div>
        </div>
      </section>

      {/* Nossa História */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="scroll-reveal" ref={addToRefs}>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Nossa História
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                A HS Reformas & Manutenção nasceu da paixão por transformar espaços e da vontade de 
                oferecer serviços de qualidade no setor de reformas e construção. Fundada por 
                profissionais experientes do ramo, nossa empresa se consolidou como referência 
                em São Paulo e região.
              </p>
              <p className="text-lg text-gray-600 mb-6">
                Ao longo dos anos, desenvolvemos uma metodologia própria que combina técnicas 
                tradicionais com inovações do mercado, sempre priorizando a satisfação do cliente 
                e a qualidade do resultado final.
              </p>
              <p className="text-lg text-gray-600">
                Hoje, somos reconhecidos pela excelência em nossos serviços, pontualidade na 
                entrega e pelo relacionamento próximo que mantemos com cada cliente.
              </p>
            </div>
            <div className="scroll-reveal" ref={addToRefs}>
              <img 
                src={teamImage} 
                alt="Nossa equipe trabalhando"
                className="rounded-lg shadow-lg w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Missão, Visão e Valores */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 scroll-reveal" ref={addToRefs}>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Nossos Valores
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Os princípios que norteiam nosso trabalho e nos tornam únicos no mercado
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="text-center scroll-reveal" ref={addToRefs}>
                <CardContent className="p-6">
                  <div className="text-yellow-600 mb-4 flex justify-center">
                    {value.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    {value.title}
                  </h3>
                  <p className="text-gray-600">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Missão e Visão */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <Card className="scroll-reveal" ref={addToRefs}>
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  Nossa Missão
                </h3>
                <p className="text-lg text-gray-600">
                  Oferecer serviços de reforma e construção com excelência, utilizando 
                  materiais de qualidade e mão de obra especializada, sempre respeitando 
                  prazos e orçamentos, para transformar os sonhos dos nossos clientes em realidade.
                </p>
              </CardContent>
            </Card>

            <Card className="scroll-reveal" ref={addToRefs}>
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  Nossa Visão
                </h3>
                <p className="text-lg text-gray-600">
                  Ser reconhecida como a empresa líder em reformas e manutenção na região, 
                  sendo referência em qualidade, inovação e atendimento ao cliente, 
                  contribuindo para a melhoria da qualidade de vida das pessoas.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Estatísticas */}
      <section className="py-20 bg-yellow-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 scroll-reveal" ref={addToRefs}>
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">
              Números que Falam por Si
            </h2>
            <p className="text-xl text-black">
              Resultados que comprovam nossa experiência e dedicação
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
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

      {/* Equipe */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="scroll-reveal" ref={addToRefs}>
              <img 
                src={workImage} 
                alt="Equipe em ação"
                className="rounded-lg shadow-lg w-full h-auto"
              />
            </div>
            <div className="scroll-reveal" ref={addToRefs}>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Nossa Equipe
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                Contamos com uma equipe de profissionais altamente qualificados e experientes, 
                cada um especializado em sua área de atuação. Nossos colaboradores passam por 
                treinamentos constantes para se manterem atualizados com as melhores práticas 
                do mercado.
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                  <span className="text-gray-700">Pedreiros e mestres de obra certificados</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                  <span className="text-gray-700">Eletricistas e encanadores licenciados</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                  <span className="text-gray-700">Pintores especializados em diferentes técnicas</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                  <span className="text-gray-700">Equipe de acabamento e detalhamento</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <div className="scroll-reveal" ref={addToRefs}>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Vamos Transformar Seu Projeto Juntos?
            </h2>
            <p className="text-xl mb-8">
              Entre em contato conosco e descubra como podemos ajudar a realizar seus sonhos
            </p>
            <a
              href="https://wa.me/5511973987061?text=Olá! Gostaria de conhecer mais sobre a HS Reformas."
              target="_blank"
              rel="noopener noreferrer"
              className="bg-yellow-500 hover:bg-yellow-600 text-black px-8 py-4 rounded-lg font-bold text-lg transition-all duration-300 transform hover:scale-105 inline-block"
            >
              FALE CONOSCO AGORA
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;

