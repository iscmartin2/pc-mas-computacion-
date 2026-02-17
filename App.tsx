
import React, { useState } from 'react';
import { BUSINESS_INFO, SERVICES } from './constants';
import AIChatWidget from './components/AIChatWidget';

const App: React.FC = () => {
  const [formStatus, setFormStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormStatus('loading');
    
    // Simulate API call (like EmailJS)
    setTimeout(() => {
      setFormStatus('success');
      (e.target as HTMLFormElement).reset();
      setTimeout(() => setFormStatus('idle'), 5000);
    }, 1500);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Header */}
      <header className="bg-[#1e2a3a] text-white shadow-xl sticky top-0 z-40 border-b-4 border-orange-500">
        <div className="container mx-auto px-4 py-4 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex flex-col items-center md:items-start">
            <h1 className="text-2xl md:text-3xl font-black tracking-tighter">
              PC <span className="text-orange-500">MAS</span> COMPUTACION
            </h1>
            <p className="text-xs text-gray-400 uppercase tracking-widest font-semibold">Tecnología de Vanguardia</p>
          </div>

          <div className="hidden lg:flex gap-6 text-sm">
            <div className="flex items-center gap-2">
              <i className="fas fa-location-dot text-orange-500"></i>
              <span className="max-w-[200px] leading-tight text-gray-300">{BUSINESS_INFO.address}</span>
            </div>
            <div className="flex items-center gap-2">
              <i className="fas fa-phone-volume text-orange-500"></i>
              <span className="text-gray-300">{BUSINESS_INFO.phone}</span>
            </div>
          </div>

          <a 
            href={BUSINESS_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#25d366] hover:bg-[#20b859] text-white px-6 py-2.5 rounded-full flex items-center gap-2 font-bold text-sm transition-all hover:scale-105 shadow-md shadow-green-900/20"
          >
            <i className="fab fa-whatsapp text-lg"></i>
            WhatsApp Directo
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=1920&q=80" 
            className="w-full h-full object-cover"
            alt="Hardware"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0f1a24]/90 via-[#0f1a24]/70 to-transparent"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-2xl">
            <span className="inline-block bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded mb-4 uppercase tracking-widest">Servicio Profesional</span>
            <h2 className="text-5xl md:text-7xl font-extrabold text-white mb-6 leading-none">
              Soluciones <span className="text-orange-500">Digitales</span> que Impulsan tu Mundo.
            </h2>
            <p className="text-xl text-gray-200 mb-10 max-w-xl leading-relaxed">
              Expertos en diagnóstico, reparación y optimización de hardware y software. Tu equipo en las manos más confiables de Durango.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#solicitar" className="bg-orange-500 hover:bg-orange-600 text-white px-10 py-4 rounded-xl font-bold text-lg transition-all shadow-lg shadow-orange-900/20 flex items-center justify-center">
                Solicitar Diagnóstico
              </a>
              <a href="#servicios" className="bg-white/10 hover:bg-white/20 text-white backdrop-blur-md px-10 py-4 rounded-xl font-bold text-lg transition-all border border-white/20 flex items-center justify-center">
                Ver Servicios
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Trusted By Stats */}
      <div className="bg-white py-10 border-b">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-3xl font-black text-[#1e2a3a]">15+</div>
              <div className="text-sm text-gray-500 font-medium">Años de Experiencia</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-black text-[#1e2a3a]">5k+</div>
              <div className="text-sm text-gray-500 font-medium">Equipos Reparados</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-black text-[#1e2a3a]">100%</div>
              <div className="text-sm text-gray-500 font-medium">Garantía de Servicio</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-black text-[#1e2a3a]">24h</div>
              <div className="text-sm text-gray-500 font-medium">Respuesta Rápida</div>
            </div>
          </div>
        </div>
      </div>

      {/* Services Section */}
      <section id="servicios" className="py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-[#1e2a3a] mb-4">Especialidades Técnicas</h2>
            <div className="w-20 h-1.5 bg-orange-500 mx-auto rounded-full mb-6"></div>
            <p className="text-gray-600 max-w-2xl mx-auto">Ofrecemos un abanico completo de servicios para que nunca te detengas. Desde micro-soldadura hasta redes corporativas.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((service) => (
              <div key={service.id} className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-gray-100 flex flex-col">
                <div className="relative h-56 overflow-hidden">
                  <img src={service.image} alt={service.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1e2a3a]/80 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 flex items-center gap-3">
                    <div className="w-12 h-12 bg-orange-500 rounded-2xl flex items-center justify-center text-white text-xl shadow-lg">
                      <i className={`fas ${service.icon}`}></i>
                    </div>
                  </div>
                </div>
                <div className="p-8 flex-1">
                  <h3 className="text-xl font-bold text-[#1e2a3a] mb-3 group-hover:text-orange-500 transition-colors uppercase tracking-tight">{service.title}</h3>
                  <p className="text-gray-500 leading-relaxed mb-6">{service.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA / Contact Form Section */}
      <section id="solicitar" className="py-24 bg-[#0f1a24] relative overflow-hidden">
        <div className="absolute top-0 right-0 -mr-32 -mt-32 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -ml-32 -mb-32 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto bg-white rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col md:flex-row">
            <div className="md:w-2/5 bg-[#1e2a3a] p-12 text-white flex flex-col justify-between">
              <div>
                <h2 className="text-4xl font-black mb-6">¡Hablemos!</h2>
                <p className="text-gray-400 mb-8">Cuéntanos qué necesita tu equipo y te daremos una solución rápida y honesta.</p>
                
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center text-orange-500 shrink-0">
                      <i className="fas fa-phone"></i>
                    </div>
                    <div>
                      <p className="text-sm font-bold text-gray-400 uppercase tracking-tighter">Llámanos</p>
                      <p className="text-lg font-medium">{BUSINESS_INFO.phone}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center text-orange-500 shrink-0">
                      <i className="fas fa-envelope"></i>
                    </div>
                    <div>
                      <p className="text-sm font-bold text-gray-400 uppercase tracking-tighter">Email</p>
                      <p className="text-lg font-medium">{BUSINESS_INFO.email}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center text-orange-500 shrink-0">
                      <i className="fas fa-map-marker-alt"></i>
                    </div>
                    <div>
                      <p className="text-sm font-bold text-gray-400 uppercase tracking-tighter">Visítanos</p>
                      <p className="text-sm font-medium leading-snug">{BUSINESS_INFO.address}</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="mt-12 pt-8 border-t border-white/10">
                <p className="text-xs text-gray-500 font-bold uppercase tracking-widest">Soporte Express 24/7 vía WhatsApp</p>
              </div>
            </div>

            <div className="md:w-3/5 p-12 bg-white">
              {formStatus === 'success' ? (
                <div className="h-full flex flex-col items-center justify-center text-center animate-in zoom-in duration-500">
                  <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-3xl mb-6">
                    <i className="fas fa-check"></i>
                  </div>
                  <h3 className="text-2xl font-bold text-[#1e2a3a] mb-2">¡Solicitud Enviada!</h3>
                  <p className="text-gray-500">Hemos recibido tus datos. Uno de nuestros técnicos te contactará a la brevedad.</p>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label className="text-xs font-black text-gray-400 uppercase tracking-tight">Nombre Completo</label>
                      <input required type="text" placeholder="Ej. Juan Pérez" className="w-full bg-gray-50 border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-orange-500 transition-all" />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-black text-gray-400 uppercase tracking-tight">Teléfono</label>
                      <input required type="tel" placeholder="618..." className="w-full bg-gray-50 border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-orange-500 transition-all" />
                    </div>
                  </div>
                  
                  <div className="space-y-1.5">
                    <label className="text-xs font-black text-gray-400 uppercase tracking-tight">Email</label>
                    <input required type="email" placeholder="hola@ejemplo.com" className="w-full bg-gray-50 border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-orange-500 transition-all" />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-black text-gray-400 uppercase tracking-tight">Servicio de Interés</label>
                    <select required className="w-full bg-gray-50 border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-orange-500 transition-all appearance-none">
                      <option value="">Selecciona un servicio</option>
                      {SERVICES.map(s => <option key={s.id} value={s.id}>{s.title}</option>)}
                      <option value="otro">Otro / Consulta General</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-black text-gray-400 uppercase tracking-tight">Detalles del problema</label>
                    <textarea rows={4} placeholder="Describe brevemente qué sucede con tu equipo..." className="w-full bg-gray-50 border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-orange-500 transition-all resize-none"></textarea>
                  </div>

                  <button 
                    disabled={formStatus === 'loading'}
                    className="w-full bg-[#1e2a3a] hover:bg-black text-white py-4 rounded-xl font-bold transition-all flex items-center justify-center gap-2 group disabled:opacity-50"
                  >
                    {formStatus === 'loading' ? (
                      <i className="fas fa-circle-notch animate-spin"></i>
                    ) : (
                      <>
                        Enviar Solicitud
                        <i className="fas fa-arrow-right group-hover:translate-x-1 transition-transform"></i>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white py-16 border-t border-gray-100">
        <div className="container mx-auto px-4 text-center">
          <div className="flex flex-col items-center gap-6">
            <h2 className="text-xl font-black text-[#1e2a3a]">
              PC <span className="text-orange-500">MAS</span> COMPUTACION
            </h2>
            <div className="flex justify-center gap-4">
              <a href="#" className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-gray-400 hover:bg-blue-500 hover:text-white transition-all"><i className="fab fa-facebook-f"></i></a>
              <a href="#" className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-gray-400 hover:bg-pink-500 hover:text-white transition-all"><i className="fab fa-instagram"></i></a>
              <a href="#" className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-gray-400 hover:bg-green-500 hover:text-white transition-all"><i className="fab fa-whatsapp"></i></a>
            </div>
            <p className="text-gray-400 text-sm max-w-sm mx-auto font-medium">
              &copy; {new Date().getFullYear()} PC MAS COMPUTACION. Todos los derechos reservados. Expertos en TI en Durango, México.
            </p>
          </div>
        </div>
      </footer>

      {/* AI Assistant Widget */}
      <AIChatWidget />
    </div>
  );
};

export default App;
