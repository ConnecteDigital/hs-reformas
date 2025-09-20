import React, { useEffect, useRef, useState } from 'react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  MessageCircle, 
  Send,
  CheckCircle
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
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

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Criar mensagem para WhatsApp
    const message = `Olá! Meu nome é ${formData.name}.

📧 Email: ${formData.email}
📱 Telefone: ${formData.phone}
🔧 Serviço de interesse: ${formData.service}

💬 Mensagem:
${formData.message}

Gostaria de solicitar um orçamento. Obrigado!`;

    const whatsappUrl = `https://wa.me/5511973987061?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
    
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  const contactInfo = [
    {
      icon: <Phone className="w-6 h-6" />,
      title: "Telefone",
      info: "(11) 97398-7061",
      action: "tel:11973987061"
    },
    {
      icon: <MessageCircle className="w-6 h-6" />,
      title: "WhatsApp",
      info: "(11) 97398-7061",
      action: "https://wa.me/5511973987061"
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: "Email",
      info: "contato@hsreformas.com.br",
      action: "mailto:contato@hsreformas.com.br"
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      title: "Localização",
      info: "São Paulo - SP",
      action: "#"
    }
  ];

  const workingHours = [
    { day: "Segunda a Sexta", hours: "08:00 - 18:00" },
    { day: "Sábado", hours: "08:00 - 12:00" },
    { day: "Domingo", hours: "Fechado" }
  ];

  const services = [
    "Reformas Residenciais",
    "Alvenaria e Reboco",
    "Drywall",
    "Gesso 3D",
    "Hidráulica",
    "Pintura e Texturas",
    "Manutenção Geral",
    "Outro"
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-gray-900 to-gray-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center scroll-reveal" ref={addToRefs}>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Entre em <span className="text-yellow-400">Contato</span>
            </h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto">
              Estamos prontos para transformar seus projetos em realidade. Fale conosco!
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="scroll-reveal" ref={addToRefs}>
              <Card>
                <CardContent className="p-8">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">
                    Solicite seu Orçamento
                  </h2>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                        Nome Completo *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                        placeholder="Seu nome completo"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                          Email *
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                          placeholder="seu@email.com"
                        />
                      </div>
                      <div>
                        <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                          Telefone *
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          required
                          value={formData.phone}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                          placeholder="(11) 99999-9999"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="service" className="block text-sm font-medium text-gray-700 mb-2">
                        Serviço de Interesse *
                      </label>
                      <select
                        id="service"
                        name="service"
                        required
                        value={formData.service}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                      >
                        <option value="">Selecione um serviço</option>
                        {services.map((service, index) => (
                          <option key={index} value={service}>
                            {service}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                        Mensagem *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        required
                        rows={5}
                        value={formData.message}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                        placeholder="Descreva seu projeto ou necessidade..."
                      />
                    </div>

                    <Button
                      type="submit"
                      className="w-full bg-yellow-500 hover:bg-yellow-600 text-black font-bold py-3 px-6 rounded-lg transition-colors flex items-center justify-center space-x-2"
                    >
                      {isSubmitted ? (
                        <>
                          <CheckCircle size={20} />
                          <span>Enviado com Sucesso!</span>
                        </>
                      ) : (
                        <>
                          <Send size={20} />
                          <span>Enviar via WhatsApp</span>
                        </>
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Contact Info */}
            <div className="space-y-8">
              {/* Contact Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {contactInfo.map((contact, index) => (
                  <Card key={index} className="service-card scroll-reveal" ref={addToRefs}>
                    <CardContent className="p-6 text-center">
                      <div className="text-yellow-600 mb-4 flex justify-center">
                        {contact.icon}
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        {contact.title}
                      </h3>
                      <a
                        href={contact.action}
                        target={contact.action.startsWith('http') ? '_blank' : '_self'}
                        rel={contact.action.startsWith('http') ? 'noopener noreferrer' : ''}
                        className="text-gray-600 hover:text-yellow-600 transition-colors"
                      >
                        {contact.info}
                      </a>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Working Hours */}
              <Card className="scroll-reveal" ref={addToRefs}>
                <CardContent className="p-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <Clock className="w-6 h-6 text-yellow-600" />
                    <h3 className="text-lg font-semibold text-gray-900">
                      Horário de Funcionamento
                    </h3>
                  </div>
                  <div className="space-y-2">
                    {workingHours.map((schedule, index) => (
                      <div key={index} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-b-0">
                        <span className="text-gray-700">{schedule.day}</span>
                        <span className="text-gray-600 font-medium">{schedule.hours}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Emergency Contact */}
              <Card className="bg-yellow-500 scroll-reveal" ref={addToRefs}>
                <CardContent className="p-6 text-center">
                  <h3 className="text-xl font-bold text-black mb-4">
                    Atendimento de Emergência
                  </h3>
                  <p className="text-black mb-6">
                    Para emergências hidráulicas ou elétricas, entre em contato conosco 24h.
                  </p>
                  <a
                    href="https://wa.me/5511973987061?text=EMERGÊNCIA! Preciso de atendimento urgente."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-bold transition-colors inline-flex items-center space-x-2"
                  >
                    <Phone size={20} />
                    <span>EMERGÊNCIA 24H</span>
                  </a>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 scroll-reveal" ref={addToRefs}>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Nossa Área de Atendimento
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Atendemos toda a região metropolitana de São Paulo
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="scroll-reveal" ref={addToRefs}>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Regiões Atendidas
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {[
                  "São Paulo - Capital",
                  "ABC Paulista",
                  "Guarulhos",
                  "Osasco",
                  "Barueri",
                  "Carapicuíba",
                  "Cotia",
                  "Taboão da Serra",
                  "Embu das Artes",
                  "Itapecerica da Serra",
                  "São Bernardo",
                  "Santo André"
                ].map((region, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">{region}</span>
                  </div>
                ))}
              </div>
              <div className="mt-8">
                <a
                  href="https://wa.me/5511973987061?text=Olá! Gostaria de saber se vocês atendem na minha região."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-yellow-500 hover:bg-yellow-600 text-black px-6 py-3 rounded-lg font-medium transition-colors inline-flex items-center space-x-2"
                >
                  <MapPin size={20} />
                  <span>Consultar Atendimento na Sua Região</span>
                </a>
              </div>
            </div>

            <div className="scroll-reveal" ref={addToRefs}>
              <div className="bg-gray-200 rounded-lg h-96 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600 text-lg">
                    Mapa da Região de Atendimento
                  </p>
                  <p className="text-gray-500 mt-2">
                    São Paulo e Região Metropolitana
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 scroll-reveal" ref={addToRefs}>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Perguntas Frequentes
            </h2>
            <p className="text-xl text-gray-600">
              Tire suas dúvidas sobre nossos serviços
            </p>
          </div>

          <div className="space-y-6">
            {[
              {
                question: "Como solicito um orçamento?",
                answer: "Você pode solicitar um orçamento através do formulário acima, pelo WhatsApp ou telefone. Fazemos uma visita técnica gratuita para avaliar seu projeto."
              },
              {
                question: "Vocês fornecem os materiais?",
                answer: "Sim, podemos fornecer todos os materiais necessários para sua obra, trabalhamos apenas com fornecedores de confiança e materiais de primeira qualidade."
              },
              {
                question: "Qual o prazo para início dos trabalhos?",
                answer: "O prazo varia conforme a disponibilidade e complexidade do projeto. Geralmente conseguimos iniciar em até 7 dias após a aprovação do orçamento."
              },
              {
                question: "Vocês oferecem garantia?",
                answer: "Sim, oferecemos garantia de 1 ano para todos os nossos serviços, cobrindo defeitos de execução e materiais utilizados."
              }
            ].map((faq, index) => (
              <Card key={index} className="scroll-reveal" ref={addToRefs}>
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">
                    {faq.question}
                  </h3>
                  <p className="text-gray-600">
                    {faq.answer}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12 scroll-reveal" ref={addToRefs}>
            <p className="text-gray-600 mb-4">
              Não encontrou a resposta que procurava?
            </p>
            <a
              href="https://wa.me/5511973987061?text=Olá! Tenho uma dúvida que não está nas perguntas frequentes."
              target="_blank"
              rel="noopener noreferrer"
              className="text-yellow-600 hover:text-yellow-700 font-medium"
            >
              Fale conosco diretamente →
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;

