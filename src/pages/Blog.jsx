import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, User, ArrowRight, Clock } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

// Importar imagens para os posts
const blogImage1 = '/assets/acabamento_design_1.jpg';
const blogImage2 = '/assets/alvenaria_construcao_3.jpg';
const blogImage3 = '/assets/banheiro_revestimento_1.jpg';

const Blog = () => {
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

  const blogPosts = [
    {
      id: 1,
      title: "Como Escolher o Piso Ideal para Sua Casa",
      excerpt: "Descubra as principais características de cada tipo de piso e como escolher o mais adequado para cada ambiente da sua casa.",
      image: blogImage1,
      author: "HS Reformas",
      date: "15 de Setembro, 2024",
      readTime: "5 min",
      category: "Dicas de Reforma"
    },
    {
      id: 2,
      title: "Manutenção Preventiva: Evite Problemas Maiores",
      excerpt: "Aprenda como uma manutenção preventiva adequada pode economizar dinheiro e evitar grandes reformas no futuro.",
      image: blogImage2,
      author: "HS Reformas",
      date: "10 de Setembro, 2024",
      readTime: "7 min",
      category: "Manutenção"
    },
    {
      id: 3,
      title: "Tendências de Design para Banheiros em 2024",
      excerpt: "Conheça as principais tendências de design para banheiros e como aplicá-las na sua reforma para criar um ambiente moderno e funcional.",
      image: blogImage3,
      author: "HS Reformas",
      date: "5 de Setembro, 2024",
      readTime: "6 min",
      category: "Design"
    }
  ];

  const categories = [
    "Dicas de Reforma",
    "Manutenção",
    "Design",
    "Construção",
    "Materiais",
    "Orçamento"
  ];

  const recentPosts = [
    "Como Escolher o Piso Ideal para Sua Casa",
    "Manutenção Preventiva: Evite Problemas Maiores",
    "Tendências de Design para Banheiros em 2024",
    "Orçamento de Reforma: Como Calcular Corretamente",
    "Materiais de Qualidade: Vale a Pena Investir?"
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-gray-900 to-gray-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center scroll-reveal" ref={addToRefs}>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Blog <span className="text-yellow-400">HS Reformas</span>
            </h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto">
              Dicas, tendências e informações valiosas sobre reformas, construção e manutenção
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Blog Posts */}
            <div className="lg:col-span-2">
              <div className="space-y-8">
                {blogPosts.map((post) => (
                  <Card key={post.id} className="service-card scroll-reveal" ref={addToRefs}>
                    <CardContent className="p-0">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
                        <div className="relative h-64 md:h-auto overflow-hidden">
                          <img 
                            src={post.image} 
                            alt={post.title}
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute top-4 left-4">
                            <span className="bg-yellow-500 text-black px-3 py-1 rounded-full text-sm font-medium">
                              {post.category}
                            </span>
                          </div>
                        </div>
                        <div className="p-6 flex flex-col justify-between">
                          <div>
                            <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-3 hover:text-yellow-600 transition-colors">
                              {post.title}
                            </h3>
                            <p className="text-gray-600 mb-4">
                              {post.excerpt}
                            </p>
                          </div>
                          <div>
                            <div className="flex items-center space-x-4 text-sm text-gray-500 mb-4">
                              <div className="flex items-center space-x-1">
                                <User size={16} />
                                <span>{post.author}</span>
                              </div>
                              <div className="flex items-center space-x-1">
                                <Calendar size={16} />
                                <span>{post.date}</span>
                              </div>
                              <div className="flex items-center space-x-1">
                                <Clock size={16} />
                                <span>{post.readTime}</span>
                              </div>
                            </div>
                            <a
                           href={`https://wa.me/5511973987061?text=Olá! Li o artigo '${post.title}' e gostaria de mais informações.`}
                              target="_blank"                             rel="noopener noreferrer"
                              className="text-yellow-600 hover:text-yellow-700 font-medium flex items-center space-x-1"
                            >
                              <span>Fale conosco sobre este assunto</span>
                              <ArrowRight size={16} />
                            </a>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Load More Button */}
              <div className="text-center mt-12 scroll-reveal" ref={addToRefs}>
                <a
                  href="https://wa.me/5511973987061?text=Olá! Gostaria de receber mais dicas sobre reformas e construção."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-yellow-500 hover:bg-yellow-600 text-black px-8 py-3 rounded-lg font-medium transition-colors"
                >
                  Receber Mais Dicas via WhatsApp
                </a>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              {/* Categories */}
              <Card className="scroll-reveal" ref={addToRefs}>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">
                    Categorias
                  </h3>
                  <div className="space-y-2">
                    {categories.map((category, index) => (
                      <a
                        key={index}
                        href={`https://wa.me/5511973987061?text=Olá! Gostaria de dicas sobre ${category}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block text-gray-600 hover:text-yellow-600 transition-colors py-2 border-b border-gray-100 last:border-b-0"
                      >
                        {category}
                      </a>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Recent Posts */}
              <Card className="scroll-reveal" ref={addToRefs}>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">
                    Posts Recentes
                  </h3>
                  <div className="space-y-3">
                    {recentPosts.map((post, index) => (
                      <a
                        key={index}
                        href={`https://wa.me/5511973987061?text=Olá! Gostaria de saber mais sobre: ${post}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block text-gray-600 hover:text-yellow-600 transition-colors text-sm leading-relaxed"
                      >
                        {post}
                      </a>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Newsletter */}
              <Card className="bg-yellow-500 scroll-reveal" ref={addToRefs}>
                <CardContent className="p-6 text-center">
                  <h3 className="text-xl font-bold text-black mb-4">
                    Receba Dicas Exclusivas
                  </h3>
                  <p className="text-black mb-6">
                    Entre em contato conosco e receba dicas exclusivas sobre reformas e manutenção.
                  </p>
                  <a
                    href="https://wa.me/5511973987061?text=Olá! Gostaria de receber dicas exclusivas sobre reformas."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-black hover:bg-gray-800 text-white px-6 py-3 rounded-lg font-medium transition-colors block"
                  >
                    Receber Dicas via WhatsApp
                  </a>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Articles */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 scroll-reveal" ref={addToRefs}>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Artigos em Destaque
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Conteúdos especiais para ajudar você em seus projetos
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Guia Completo de Reformas",
                description: "Tudo que você precisa saber antes de começar uma reforma",
                icon: "📋"
              },
              {
                title: "Calculadora de Materiais",
                description: "Como calcular a quantidade certa de materiais para sua obra",
                icon: "🧮"
              },
              {
                title: "Cronograma de Obra",
                description: "Organize sua reforma com um cronograma eficiente",
                icon: "📅"
              }
            ].map((article, index) => (
              <Card key={index} className="text-center service-card scroll-reveal" ref={addToRefs}>
                <CardContent className="p-8">
                  <div className="text-4xl mb-4">{article.icon}</div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    {article.title}
                  </h3>
                  <p className="text-gray-600 mb-6">
                    {article.description}
                  </p>
                  <a
                    href={`https://wa.me/5511973987061?text=Olá! Gostaria de saber mais sobre: ${article.title}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-yellow-600 hover:text-yellow-700 font-medium flex items-center justify-center space-x-1"
                  >
                    <span>Saiba mais</span>
                    <ArrowRight size={16} />
                  </a>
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
              Precisa de Ajuda Profissional?
            </h2>
            <p className="text-xl mb-8">
              Nossa equipe está pronta para transformar suas ideias em realidade
            </p>
            <a
              href="https://wa.me/5511973987061?text=Olá! Preciso de ajuda profissional para meu projeto."
              target="_blank"
              rel="noopener noreferrer"
              className="bg-yellow-500 hover:bg-yellow-600 text-black px-8 py-4 rounded-lg font-bold text-lg transition-all duration-300 transform hover:scale-105 inline-block"
            >
              FALE COM NOSSOS ESPECIALISTAS
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blog;

