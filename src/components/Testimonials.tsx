import React from 'react';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Ana Silva',
    pet: 'Luna (Golden Retriever)',
    content: 'O atendimento na Quiron é impecável. A Dra. é extremamente atenciosa e salvou minha Luna. Super recomendo!',
    rating: 5
  },
  {
    name: 'Marcos Oliveira',
    pet: 'Thor (SRD)',
    content: 'Melhor clínica da região. Sempre sou muito bem recebido e os preços são justos pela qualidade do serviço.',
    rating: 5
  },
  {
    name: 'Juliana Costa',
    pet: 'Mia (Persa)',
    content: 'Equipe nota 10! Cuidam dos gatos com uma delicadeza que nunca vi em outro lugar. 4.9 estrelas é pouco!',
    rating: 5
  }
];

const Testimonials = () => {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-primary font-bold tracking-wider uppercase text-sm">Depoimentos</h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-gray-900">O que os Tutores dizem</h3>
          <div className="flex items-center justify-center space-x-2 text-yellow-400">
            {[1, 2, 3, 4, 5].map((i) => (
              <Star key={i} className="w-6 h-6 fill-current" />
            ))}
            <span className="text-gray-900 font-bold ml-2">4.9 (174 avaliações no Google)</span>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div key={i} className="relative p-8 bg-accent rounded-3xl border border-primary/5">
              <Quote className="absolute top-6 right-8 w-12 h-12 text-primary/10" />
              <div className="flex mb-4">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className="w-4 h-4 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-700 leading-relaxed mb-6 italic">
                "{t.content}"
              </p>
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center font-bold text-primary">
                  {t.name[0]}
                </div>
                <div>
                  <p className="font-bold text-gray-900 leading-none">{t.name}</p>
                  <p className="text-sm text-primary mt-1">Tutor(a) do {t.pet}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;