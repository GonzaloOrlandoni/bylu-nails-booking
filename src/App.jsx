import { useState } from 'react';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { DayPicker } from 'react-day-picker';
import 'react-day-picker/dist/style.css';
import { MapPin, Phone, Clock, ArrowRight, ArrowLeft, CheckCircle2, CreditCard, Banknote } from 'lucide-react';

function App() {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const [formData, setFormData] = useState({
    service: null,
    date: null,
    time: null,
    name: '',
    phone: '',
    removeMaterial: false,
    designDetails: '',
    paymentMethod: ''
  });

  const services = [
    { id: 'semi', name: 'Esmaltado Semipermanente', price: '$12.000', duration: '60 min' },
    { id: 'softgel', name: 'Soft Gel', price: '$14.000', duration: '90 min' },
    { id: 'kapping', name: 'Kapping', price: '$16.000', duration: '90 min' }
  ];

  const timeSlots = [
    '09:00', '10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00', '18:00'
  ];

  const handleServiceSelect = (service) => {
    setFormData({ ...formData, service });
    setStep(2);
  };

  const handleDateSelect = (date) => {
    setFormData({ ...formData, date, time: null });
  };

  const handleTimeSelect = (time) => {
    setFormData({ ...formData, time });
  };

  const nextStep = () => setStep(step + 1);
  const prevStep = () => {
    setStep(step - 1);
    setError(null);
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    setError(null);
    try {
      // Usaremos la variable de entorno o localhost por defecto
      const backendUrl = import.meta.env.VITE_BACKEND_URL || 'http://localhost:3000';
      const response = await fetch(`${backendUrl}/api/bookings`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error('Hubo un error al procesar tu solicitud');
      }

      setStep(4);
    } catch (err) {
      setError('Error de conexión. Por favor, intenta de nuevo o comunícate por WhatsApp.');
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Funciones para manejar el form
  const isStep2Valid = formData.date && formData.time;
  const isStep3Valid = formData.name.trim().length >= 3 && formData.phone.length >= 8 && formData.paymentMethod;

  return (
    <div className="min-h-screen flex flex-col bg-pink-50/30">
      <main className="flex-grow flex items-center justify-center p-4 my-8">
        <div className="bg-white max-w-md w-full rounded-2xl shadow-xl overflow-hidden border border-pink-100">
          
          {/* Header */}
          <div className="bg-gradient-to-b from-pink-50 to-white p-8 text-center relative border-b border-pink-50">
            <button 
              onClick={() => {
                setStep(1);
                setFormData({ service: null, date: null, time: null, name: '', phone: '', removeMaterial: false, designDetails: '', paymentMethod: '' });
              }}
              className="flex flex-col items-center hover:opacity-80 transition-opacity cursor-pointer group w-full"
            >
              <div className="w-20 h-20 bg-white rounded-full shadow-md flex items-center justify-center mb-4 border border-pink-100 group-hover:shadow-lg transition-shadow">
                <span className="font-serif font-bold text-3xl text-pink-300">LN</span>
              </div>
              <h1 className="font-serif text-3xl text-gray-800 mb-1">bylu._nails</h1>
            </button>
            <p className="text-sm text-pink-500 font-medium">Reserva tu turno online</p>
            
            {/* Progress Bar */}
            <div className="flex justify-center items-center mt-6 space-x-2">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className={`h-1.5 rounded-full transition-all duration-300 ${step >= i ? 'w-8 bg-pink-400' : 'w-4 bg-gray-200'}`} />
              ))}
            </div>
          </div>

          {/* Content */}
          <div className="p-6 sm:p-8">
            
            {/* STEP 1: SERVICE */}
            {step === 1 && (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                <h2 className="text-xl font-serif text-gray-800 mb-6">Elige tu servicio</h2>
                <div className="space-y-4">
                  {services.map((svc) => (
                    <button 
                      key={svc.id}
                      onClick={() => handleServiceSelect(svc)}
                      className="w-full text-left p-4 rounded-xl border border-gray-100 hover:border-pink-300 hover:shadow-md transition-all flex justify-between items-center group bg-white"
                    >
                      <div>
                        <p className="font-medium text-gray-800 group-hover:text-pink-600 transition-colors">{svc.name}</p>
                        <div className="flex items-center text-xs text-gray-500 mt-2 space-x-1">
                          <Clock className="w-3 h-3" />
                          <span>Aprox. {svc.duration}</span>
                        </div>
                      </div>
                      <span className="font-bold text-pink-500 bg-pink-50 px-3 py-1 rounded-full text-sm">{svc.price}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* STEP 2: DATE & TIME */}
            {step === 2 && (
              <div className="animate-in fade-in slide-in-from-right-4 duration-500">
                <h2 className="text-xl font-serif text-gray-800 mb-2">Día y Hora</h2>
                <p className="text-sm text-gray-500 mb-6">Servicio: <span className="font-medium text-pink-500">{formData.service?.name}</span></p>
                
                <div className="flex justify-center mb-6 bg-gray-50 rounded-xl p-2 border border-gray-100">
                  <DayPicker 
                    mode="single"
                    selected={formData.date}
                    onSelect={handleDateSelect}
                    locale={es}
                    disabled={{ before: new Date() }}
                    modifiersClassNames={{
                      selected: 'bg-pink-500 text-white font-bold hover:bg-pink-600',
                      today: 'text-pink-600 font-bold'
                    }}
                    styles={{
                      caption: { color: '#374151' },
                      head_cell: { color: '#9ca3af' }
                    }}
                  />
                </div>

                {formData.date && (
                  <div className="animate-in fade-in slide-in-from-top-2">
                    <h3 className="text-sm font-medium text-gray-700 mb-3">Horarios disponibles:</h3>
                    <div className="grid grid-cols-3 gap-2">
                      {timeSlots.map((time) => (
                        <button
                          key={time}
                          onClick={() => handleTimeSelect(time)}
                          className={`py-2 rounded-lg text-sm transition-all border ${
                            formData.time === time 
                              ? 'bg-pink-500 text-white border-pink-500 shadow-sm font-medium' 
                              : 'bg-white text-gray-700 border-gray-200 hover:border-pink-300 hover:text-pink-600'
                          }`}
                        >
                          {time}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex justify-between mt-8 pt-4 border-t border-gray-100">
                  <button onClick={prevStep} className="flex items-center text-gray-500 text-sm font-medium hover:text-pink-500 transition-colors">
                    <ArrowLeft className="w-4 h-4 mr-1" /> Volver
                  </button>
                  <button 
                    onClick={nextStep} 
                    disabled={!isStep2Valid}
                    className={`flex items-center px-5 py-2 rounded-full text-sm font-medium transition-all shadow-sm ${
                      isStep2Valid ? 'bg-gray-900 text-white hover:bg-pink-600' : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    }`}
                  >
                    Siguiente <ArrowRight className="w-4 h-4 ml-1" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 3: DETAILS */}
            {step === 3 && (
              <div className="animate-in fade-in slide-in-from-right-4 duration-500">
                <h2 className="text-xl font-serif text-gray-800 mb-6">Tus Datos</h2>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-gray-500 mb-1 ml-1 uppercase tracking-wider">Nombre completo</label>
                    <input 
                      type="text" 
                      value={formData.name}
                      onChange={(e) => {
                        const onlyLetters = e.target.value.replace(/[^a-zA-ZáéíóúÁÉÍÓÚñÑ\s]/g, '');
                        setFormData({...formData, name: onlyLetters});
                      }}
                      placeholder="Ej: María García"
                      className="w-full p-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-pink-400 focus:ring-1 focus:ring-pink-400 focus:bg-white transition-all" 
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-500 mb-1 ml-1 uppercase tracking-wider">WhatsApp (Solo números)</label>
                    <input 
                      type="tel" 
                      value={formData.phone}
                      onChange={(e) => {
                        const onlyNumbers = e.target.value.replace(/\D/g, '');
                        setFormData({...formData, phone: onlyNumbers});
                      }}
                      placeholder="Ej: 1122334455"
                      className="w-full p-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-pink-400 focus:ring-1 focus:ring-pink-400 focus:bg-white transition-all" 
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-500 mb-2 ml-1 uppercase tracking-wider">Medio de Pago</label>
                    <div className="grid grid-cols-2 gap-3">
                      <button 
                        onClick={() => setFormData({...formData, paymentMethod: 'efectivo'})}
                        className={`flex flex-col items-center justify-center p-4 rounded-xl border transition-all ${
                          formData.paymentMethod === 'efectivo' ? 'border-pink-500 bg-pink-50 text-pink-700 shadow-sm' : 'border-gray-200 text-gray-500 hover:border-pink-300'
                        }`}
                      >
                        <Banknote className="w-6 h-6 mb-2" />
                        <span className="text-sm font-medium">Efectivo</span>
                      </button>
                      <button 
                        onClick={() => setFormData({...formData, paymentMethod: 'transferencia'})}
                        className={`flex flex-col items-center justify-center p-4 rounded-xl border transition-all ${
                          formData.paymentMethod === 'transferencia' ? 'border-pink-500 bg-pink-50 text-pink-700 shadow-sm' : 'border-gray-200 text-gray-500 hover:border-pink-300'
                        }`}
                      >
                        <CreditCard className="w-6 h-6 mb-2" />
                        <span className="text-sm font-medium">Transferencia</span>
                      </button>
                    </div>
                  </div>
                  
                  <div className="pt-2">
                    <label className="flex items-start space-x-3 p-4 bg-pink-50/50 rounded-xl border border-pink-100 cursor-pointer hover:bg-pink-50 transition-colors">
                      <input 
                        type="checkbox" 
                        checked={formData.removeMaterial}
                        onChange={(e) => setFormData({...formData, removeMaterial: e.target.checked})}
                        className="mt-0.5 w-4 h-4 text-pink-500 border-gray-300 rounded focus:ring-pink-500 cursor-pointer" 
                      />
                      <span className="text-sm text-gray-700">Tengo material de otro lugar que necesito retirar.</span>
                    </label>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-500 mb-1 ml-1 uppercase tracking-wider">Diseño a realizar (Opcional)</label>
                    <textarea 
                      placeholder="Ej: Francesitas, efecto perla, color liso..." 
                      rows="2" 
                      value={formData.designDetails}
                      onChange={(e) => setFormData({...formData, designDetails: e.target.value})}
                      className="w-full p-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-pink-400 focus:ring-1 focus:ring-pink-400 focus:bg-white transition-all resize-none"
                    ></textarea>
                  </div>
                </div>

                {error && (
                  <div className="mt-4 p-3 bg-red-50 border border-red-200 text-red-600 rounded-lg text-sm font-medium animate-in fade-in">
                    {error}
                  </div>
                )}

                <div className="flex justify-between mt-8 pt-4 border-t border-gray-100">
                  <button onClick={prevStep} disabled={isSubmitting} className="flex items-center text-gray-500 text-sm font-medium hover:text-pink-500 transition-colors disabled:opacity-50">
                    <ArrowLeft className="w-4 h-4 mr-1" /> Volver
                  </button>
                  <button 
                    onClick={handleSubmit} 
                    disabled={!isStep3Valid || isSubmitting}
                    className={`flex items-center justify-center px-6 py-2.5 rounded-full text-sm font-medium transition-all shadow-sm min-w-[150px] ${
                      isStep3Valid ? 'bg-gray-900 text-white hover:bg-pink-600' : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    }`}
                  >
                    {isSubmitting ? (
                      <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                    ) : (
                      'Confirmar Turno'
                    )}
                  </button>
                </div>
              </div>
            )}

            {/* STEP 4: SUCCESS & LOCATION */}
            {step === 4 && (
              <div className="animate-in zoom-in-95 duration-500 text-center">
                <div className="w-20 h-20 bg-green-50 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h2 className="text-2xl font-serif text-gray-800 mb-2">¡Turno Solicitado!</h2>
                <p className="text-gray-500 mb-8 text-sm">Tu solicitud fue enviada correctamente. Lu te contactará por WhatsApp para confirmar.</p>
                
                <div className="bg-gray-50 rounded-2xl p-5 text-left border border-gray-100 mb-8">
                  <h3 className="font-medium text-gray-800 mb-4 flex items-center">
                    <MapPin className="w-4 h-4 mr-2 text-pink-500" /> 
                    ¿Dónde nos encontramos?
                  </h3>
                  <div className="rounded-xl overflow-hidden shadow-sm border border-gray-200 mb-4">
                    {/* Mapa Orientativo Estático de Parque Avellaneda */}
                    <iframe 
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13131.785317666992!2d-58.48705035251412!3d-34.63077366571557!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95bcc9737f22572b%3A0xe5a3c1fcfbcaf290!2sParque%20Avellaneda%2C%20Cdad.%20Aut%C3%B3noma%20de%20Buenos%20Aires!5e0!3m2!1ses!2sar!4v1714494916845!5m2!1ses!2sar" 
                      width="100%" 
                      height="180" 
                      style={{ border: 0 }} 
                      allowFullScreen="" 
                      loading="lazy" 
                      referrerPolicy="no-referrer-when-downgrade"
                    ></iframe>
                  </div>
                  <p className="text-sm text-gray-600">
                    <strong>Ubicación:</strong> Parque Avellaneda, CABA.<br/>
                    <span className="text-xs text-gray-500 mt-1 block">La dirección exacta te será enviada por WhatsApp al confirmar.</span>
                  </p>
                </div>

                <button onClick={() => {
                  setStep(1);
                  setFormData({ service: null, date: null, time: null, name: '', phone: '', removeMaterial: false, designDetails: '', paymentMethod: '' });
                }} className="text-pink-500 font-medium text-sm hover:underline">
                  Volver al inicio
                </button>
              </div>
            )}

          </div>
        </div>
      </main>

      {/* Footer GOWS + Redes */}
      <footer className="w-full text-center pb-8 pt-4 text-gray-500 space-y-4">
        <div className="flex justify-center space-x-4">
          <a href="https://www.instagram.com/bylu._nails/" target="_blank" rel="noreferrer" className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm hover:text-pink-500 hover:shadow transition-all border border-pink-50">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
          </a>
          <a href="https://wa.me/5491136524970?text=Hola%20Lu!%20Me%20gustar%C3%ADa%20hacerte%20una%20consulta%20sobre%20tus%20servicios." target="_blank" rel="noreferrer" className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm hover:text-green-500 hover:shadow transition-all border border-pink-50">
            <Phone className="w-5 h-5" />
          </a>
        </div>
        <div className="text-xs">
          <p>© {new Date().getFullYear()} bylu._nails. Todos los derechos reservados.</p>
          <a href="https://gows-web-oficial.vercel.app/" target="_blank" rel="noreferrer" className="inline-flex items-center mt-2 opacity-70 hover:opacity-100 transition-opacity group">
            <span className="mr-1">Powered by</span>
            <span className="font-bold tracking-tight text-gray-900 group-hover:text-pink-600 transition-colors">GO Web Solutions</span>
          </a>
        </div>
      </footer>
    </div>
  );
}

export default App;
