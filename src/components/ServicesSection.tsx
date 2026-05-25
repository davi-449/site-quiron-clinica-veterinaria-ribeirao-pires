import React from 'react';
import { Stethoscope, Syringe, Scissors, FlaskConical } from 'lucide-react';

const services = [
  {
    title: 'Consultas',
    description: 'Check-ups preventivos e consultas especializadas para garantir a saúde do seu pet.',
    icon: Stethoscope,
    color: 'bg-blue-50 text-blue-600',
  },
  {
    title: 'Vacinas',
    description: 'Protocolo vacinal completo para proteger seu melhor amigo contra diversas doenças.',
    icon: Syringe,
    color: 'bg-green-50 text-green-600',
  },
  {
    title: 'Cirurgias',
    description: 'Centro cirúrgico moderno e equipe qualificada para procedimentos eletivos e emergenciais.',
    icon: Scissors,
    color: 'bg-purple-50 text-purple-600',
  },
  {
    title: 'Exames',
    description: 'Diagnóstico preciso com exames laboratoriais e de imagem integrados.',
    icon: FlaskConical,
    color: 'bg-orange-50 text-orange-600',
  },
];

const ServicesSection = () => {
  return (
    <section id="servicos" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-primary font-bold tracking-wider uppercase text-sm">O que fazemos</h2>
          <p className="text-3xl md:text-4xl font-extrabold text-gray-900">Serviços Completos para seu Pet</p>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Oferecemos uma gama completa de cuidados veterinários, desde o básico até o mais avançado.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group p-8 bg-white border border-gray-100 rounded-3xl hover:border-primary/20 hover:shadow-2xl hover:shadow-primary/5 transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110 ${service.color}`}>
                <service.icon className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                {service.description}
              </p>
              <a href="/servicos" className="text-primary font-bold text-sm inline-flex items-center group-hover:underline">
                Saiba mais
                <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;