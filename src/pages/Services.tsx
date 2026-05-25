import React from 'react';
import { Stethoscope, Syringe, Scissors, FlaskConical, Heart, Shield, Activity, Microscope } from 'lucide-react';

const detailedServices = [
  {
    title: 'Clínica Geral',
    description: 'Consultas de rotina, avaliação física completa e acompanhamento preventivo.',
    icon: Stethoscope,
  },
  {
    title: 'Vacinação',
    description: 'Proteção essencial com vacinas importadas e protocolos personalizados.',
    icon: Shield,
  },
  {
    title: 'Centro Cirúrgico',
    description: 'Procedimentos seguros com anestesia inalatória e monitoramento constante.',
    icon: Scissors,
  },
  {
    title: 'Exames Laboratoriais',
    description: 'Resultados rápidos e precisos para diagnósticos eficazes.',
    icon: FlaskConical,
  },
  {
    title: 'Especialidades',
    description: 'Odontologia, Dermatologia, Cardiologia e mais.',
    icon: Heart,
  },
  {
    title: 'Exames de Imagem',
    description: 'Ultrassonografia e Raio-X digital para avaliação interna.',
    icon: Activity,
  },
  {
    title: 'Internação',
    description: 'Monitoramento 24h em ambiente controlado e confortável.',
    icon: Microscope,
  },
  {
    title: 'Microchipagem',
    description: 'Segurança e identificação definitiva para o seu pet.',
    icon: Syringe,
  },
];

const Services = () => {
  return (
    <div className="pt-10">
      <section className="bg-primary text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-6">Nossos Serviços</h1>
          <p className="text-xl text-secondary max-w-2xl mx-auto">
            Cuidado integral para todas as fases da vida do seu melhor amigo.
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {detailedServices.map((service, index) => (
              <div key={index} className="p-8 bg-white border border-gray-100 rounded-3xl shadow-sm hover:shadow-xl transition-all">
                <service.icon className="w-10 h-10 text-primary mb-6" />
                <h3 className="text-xl font-bold mb-4">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-accent py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-8">Precisa de um atendimento especializado?</h2>
          <a
            href="https://wa.me/551148294100"
            className="inline-flex items-center justify-center px-10 py-4 rounded-full bg-primary text-white font-bold text-lg hover:bg-primary/90 shadow-lg transition-all"
          >
            Agendar Consulta
          </a>
        </div>
      </section>
    </div>
  );
};

export default Services;