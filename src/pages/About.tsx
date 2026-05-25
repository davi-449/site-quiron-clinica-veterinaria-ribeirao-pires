import React from 'react';

const About = () => {
  return (
    <div className="pt-10">
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-8 leading-tight">
                Dedicados ao bem-estar animal desde o primeiro dia.
              </h1>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                A Quiron Clínica Veterinária é referência em Ribeirão Pires por sua abordagem humanizada e técnica. Nossa missão é proporcionar saúde e longevidade aos animais de estimação, fortalecendo o vínculo entre pets e tutores.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                Contamos com uma equipe de especialistas apaixonados pelo que fazem, sempre buscando as melhores práticas da medicina veterinária mundial.
              </p>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1581888227599-779811939961?auto=format&fit=crop&q=80&w=800"
                alt="Equipe Veterinária"
                className="rounded-3xl shadow-2xl"
              />
              <div className="absolute -bottom-8 -left-8 bg-secondary p-8 rounded-3xl text-white shadow-xl hidden md:block">
                <p className="text-4xl font-bold">100%</p>
                <p className="text-sm font-medium uppercase tracking-widest">Comprometimento</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-accent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Nossos Valores</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-12 text-center">
            <div className="space-y-4">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto text-primary text-2xl font-bold">1</div>
              <h3 className="text-xl font-bold">Ética</h3>
              <p className="text-gray-600">Transparência e honestidade em todos os nossos procedimentos e orientações.</p>
            </div>
            <div className="space-y-4">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto text-primary text-2xl font-bold">2</div>
              <h3 className="text-xl font-bold">Empatia</h3>
              <p className="text-gray-600">Entendemos a dor e o amor dos tutores, tratando cada pet como se fosse nosso.</p>
            </div>
            <div className="space-y-4">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto text-primary text-2xl font-bold">3</div>
              <h3 className="text-xl font-bold">Qualidade</h3>
              <p className="text-gray-600">Busca incessante pela excelência técnica e infraestrutura de ponta.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;