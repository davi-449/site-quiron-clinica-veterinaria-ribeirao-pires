import React from 'react';
import { MapPin, Phone, Mail, MessageCircle } from 'lucide-react';

const Contact = () => {
  return (
    <div className="pt-10 pb-24">
      <section className="bg-primary text-white py-20 mb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-6">Entre em Contato</h1>
          <p className="text-xl text-secondary max-w-2xl mx-auto">
            Estamos prontos para atender você e seu pet. Escolha o melhor canal.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-16">
          <div className="space-y-12">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-gray-900">Canais de Atendimento</h2>
              <p className="text-gray-600 text-lg">
                Agende consultas, tire dúvidas ou solicite orçamentos através dos nossos canais oficiais.
              </p>
            </div>

            <div className="grid gap-6">
              <a
                href="https://wa.me/551148294100"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center p-6 bg-white border border-gray-100 rounded-2xl shadow-sm hover:border-primary/20 hover:shadow-md transition-all group"
              >
                <div className="p-4 bg-green-50 text-green-600 rounded-xl mr-6 group-hover:scale-110 transition-transform">
                  <MessageCircle className="w-8 h-8" />
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-500 uppercase">WhatsApp</p>
                  <p className="text-xl font-bold text-gray-900">(11) 4829-4100</p>
                </div>
              </a>

              <div className="flex items-center p-6 bg-white border border-gray-100 rounded-2xl shadow-sm">
                <div className="p-4 bg-primary/5 text-primary rounded-xl mr-6">
                  <Mail className="w-8 h-8" />
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-500 uppercase">E-mail</p>
                  <p className="text-xl font-bold text-gray-900">contato@quironvet.com.br</p>
                </div>
              </div>

              <div className="flex items-center p-6 bg-white border border-gray-100 rounded-2xl shadow-sm">
                <div className="p-4 bg-primary/5 text-primary rounded-xl mr-6">
                  <MapPin className="w-8 h-8" />
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-500 uppercase">Localização</p>
                  <p className="text-xl font-bold text-gray-900">Av. Pref. Valdírio Prisco, 310 - Ribeirão Pires</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-accent rounded-3xl p-10 shadow-inner">
            <h2 className="text-2xl font-bold text-gray-900 mb-8">Horários de Atendimento</h2>
            <div className="space-y-4">
              <div className="flex justify-between items-center py-4 border-b border-gray-200">
                <span className="font-medium text-gray-700">Segunda a Sexta</span>
                <span className="font-bold text-primary">08:00 - 18:00</span>
              </div>
              <div className="flex justify-between items-center py-4 border-b border-gray-200">
                <span className="font-medium text-gray-700">Sábado</span>
                <span className="font-bold text-primary">08:00 - 13:00</span>
              </div>
              <div className="flex justify-between items-center py-4 text-gray-400">
                <span className="font-medium">Domingo e Feriados</span>
                <span className="font-bold">Fechado</span>
              </div>
            </div>
            <div className="mt-12 p-6 bg-white rounded-2xl border-l-4 border-primary">
              <p className="text-gray-600 italic">
                "Para emergências fora do horário comercial, recomendamos procurar o hospital veterinário 24h mais próximo."
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;