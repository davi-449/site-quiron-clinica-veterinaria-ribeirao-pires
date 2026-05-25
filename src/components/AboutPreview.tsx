import React from 'react';

const AboutPreview = () => {
  return (
    <section className="py-24 bg-accent relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="order-2 md:order-1 relative">
            <div className="grid grid-cols-2 gap-4">
              <img
                src="https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&q=80&w=400"
                alt="Clínica Veterinária"
                className="rounded-2xl shadow-lg mt-8"
              />
              <img
                src="https://images.unsplash.com/photo-1599443015574-be5fe8a05783?auto=format&fit=crop&q=80&w=400"
                alt="Cachorro feliz"
                className="rounded-2xl shadow-lg"
              />
            </div>
            {/* Experience Badge */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-white p-8 rounded-full text-center shadow-2xl border-4 border-white">
              <p className="text-3xl font-bold italic leading-none">Anos</p>
              <p className="text-sm font-medium uppercase tracking-widest">de Cuidado</p>
            </div>
          </div>

          <div className="order-1 md:order-2 space-y-8">
            <h2 className="text-primary font-bold tracking-wider uppercase text-sm">Sobre Nós</h2>
            <h3 className="text-3xl md:text-5xl font-extrabold text-gray-900 leading-tight">
              Excelência e Amor em cada atendimento.
            </h3>
            <p className="text-lg text-gray-600 leading-relaxed">
              A Quiron Clínica Veterinária nasceu do sonho de oferecer um atendimento verdadeiramente humanizado em Ribeirão Pires. Nossa infraestrutura foi pensada para o conforto dos pets e tranquilidade dos tutores.
            </p>
            <ul className="space-y-4">
              {[
                'Equipe altamente qualificada e em constante atualização',
                'Ambiente acolhedor e seguro para todas as espécies',
                'Equipamentos modernos para diagnósticos precisos',
                'Compromisso ético e amor incondicional pelos animais'
              ].map((item, i) => (
                <li key={i} className="flex items-center space-x-3 text-gray-700 font-medium">
                  <div className="flex-shrink-0 w-5 h-5 bg-primary/10 rounded-full flex items-center justify-center">
                    <div className="w-2 h-2 bg-primary rounded-full" />
                  </div>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="pt-4">
              <a
                href="/sobre-nos"
                className="inline-flex items-center font-bold text-primary hover:text-primary/80 transition-colors"
              >
                Conheça nossa história completa
                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutPreview;