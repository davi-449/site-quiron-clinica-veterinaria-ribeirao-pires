import React from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative bg-accent overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-[500px] h-[500px] bg-secondary/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/4 w-[400px] h-[400px] bg-primary/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="text-center md:text-left space-y-8">
            <div className="inline-flex items-center space-x-2 bg-white px-4 py-2 rounded-full shadow-sm border border-primary/10">
              <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse" />
              <span className="text-xs font-bold uppercase tracking-wider text-primary">Aberto e Pronto para Atender</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 leading-tight">
              Cuidado especializado para quem você <span className="text-primary italic">mais ama.</span>
            </h1>
            
            <p className="text-lg text-gray-600 max-w-xl mx-auto md:mx-0">
              Na Quiron Clínica Veterinária, unimos medicina de ponta com o carinho que seu pet merece. De consultas de rotina a cirurgias complexas em Ribeirão Pires.
            </p>

            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 justify-center md:justify-start">
              <a
                href="https://wa.me/551148294100"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-primary text-white font-bold text-lg hover:bg-primary/90 transition-all shadow-xl hover:shadow-primary/20 transform hover:-translate-y-1"
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                Agendar via WhatsApp
              </a>
              <a
                href="#servicos"
                className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-white text-gray-900 font-bold text-lg border-2 border-gray-100 hover:border-primary/20 transition-all"
              >
                Ver Serviços
                <ArrowRight className="ml-2 w-5 h-5" />
              </a>
            </div>

            <div className="flex items-center justify-center md:justify-start space-x-4 pt-4">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <img
                    key={i}
                    className="w-10 h-10 rounded-full border-2 border-white object-cover"
                    src={`https://i.pravatar.cc/100?img=${i + 10}`}
                    alt="Cliente satisfeito"
                  />
                ))}
              </div>
              <div className="text-sm">
                <p className="font-bold text-gray-900">4.9/5 estrelas</p>
                <p className="text-gray-500">+170 tutores confiam em nós</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-500">
              <img
                src="https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?auto=format&fit=crop&q=80&w=800"
                alt="Veterinário cuidando de um cão"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Floating Card */}
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl hidden lg:block animate-bounce-slow">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-secondary/20 rounded-xl">
                  <PawPrintIcon />
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-900">Atendimento Humanizado</p>
                  <p className="text-xs text-gray-500">Seu pet em boas mãos</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const PawPrintIcon = () => (
  <svg className="w-6 h-6 text-primary" fill="currentColor" viewBox="0 0 24 24">
    <path d="M12,2C15.31,2 18,4.69 18,8C18,11.31 15.31,14 12,14C8.69,14 6,11.31 6,8C6,4.69 8.69,2 12,2M12,16C15.31,16 22,17.69 22,21V22H2V21C2,17.69 8.69,16 12,16Z" />
  </svg>
);

export default Hero;