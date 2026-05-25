import React from 'react';
import { MapPin, Phone, Clock, Mail } from 'lucide-react';

const Location = () => {
  return (
    <section id="contato" className="py-24 bg-accent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-8">
            <h2 className="text-primary font-bold tracking-wider uppercase text-sm">Onde Estamos</h2>
            <h3 className="text-3xl md:text-4xl font-extrabold text-gray-900">Visite nossa clínica em Ribeirão Pires</h3>
            
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-primary/10 rounded-xl text-primary">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-bold text-gray-900">Endereço</p>
                  <p className="text-gray-600 text-lg">Av. Pref. Valdírio Prisco, 310 - Ribeirão Pires, SP</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="p-3 bg-primary/10 rounded-xl text-primary">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-bold text-gray-900">WhatsApp</p>
                  <a href="https://wa.me/551148294100" className="text-gray-600 text-lg hover:text-primary transition-colors">(11) 4829-4100</a>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="p-3 bg-primary/10 rounded-xl text-primary">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-bold text-gray-900">Horário de Funcionamento</p>
                  <p className="text-gray-600 text-lg">Segunda a Sexta: 08:00 - 18:00</p>
                  <p className="text-gray-600 text-lg">Sábado: 08:00 - 13:00</p>
                </div>
              </div>
            </div>

            <a
              href="https://wa.me/551148294100"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full md:w-auto items-center justify-center px-10 py-4 rounded-full bg-primary text-white font-bold text-lg hover:bg-primary/90 shadow-lg transition-all"
            >
              Falar com Atendente
            </a>
          </div>

          <div className="h-[400px] md:h-auto min-h-[400px] rounded-3xl overflow-hidden shadow-2xl border-8 border-white">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3653.208451457885!2d-46.41320422466542!3d-23.70425947870409!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce1356f9f4a9b5%3A0x7d6f5f9f9f9f9f9f!2sAv.%20Pref.%20Vald%C3%ADrio%20Prisco%2C%20310%20-%20Centro%2C%20Ribeir%C3%A3o%20Pires%20-%20SP%2C%2009400-000!5e0!3m2!1spt-BR!2sbr!4v1700000000000!5m2!1spt-BR!2sbr"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Location;