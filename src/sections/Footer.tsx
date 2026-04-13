import { Egg, Facebook, Instagram, Youtube, MessageCircle, Phone, MapPin, Truck } from 'lucide-react';

const footerLinks = {
  contacto: [
    { label: '+52 667 408 5994', href: 'https://wa.me/526674085994', icon: Phone },
    { label: 'Carretera a Colotlán KM 4.5, Tesistán, 45200 Zapopan, Jal., México', href: '#', icon: MapPin },
    { label: 'Despachos a todo México', href: '#', icon: Truck },
  ],
};

export default function Footer() {
  const handleWhatsAppClick = () => {
    const gallina = "\uD83D\uDC14"; 
    const huevo = "\uD83E\uDD5A";
    const text = `¡Hola! Me interesa información sobre sus gallinas ponedoras en Agaves Mx. ${gallina}${huevo}`;
    const message = encodeURIComponent(text);
    window.open(`https://wa.me/526674085994?text=${message}`, '_blank');
  };

  return (
    <footer className="bg-[#1e1e1e] text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-[#f7c35f] rounded-full flex items-center justify-center shadow-lg shadow-[#f7c35f]/10">
                <Egg className="w-6 h-6 text-[#1e1e1e]" />
              </div>
              <span className="font-display text-2xl font-bold tracking-tight text-white">Agaves Mx</span>
            </div>
            <p className="text-white/70 mb-6 leading-relaxed">
              Granja familiar dedicada a la cría de gallinas ponedoras felices y saludables en Zapopan. Brindando calidad y trayectoria para el productor mexicano.
            </p>

            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#f7c35f] hover:text-[#1e1e1e] transition-all duration-300">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#f7c35f] hover:text-[#1e1e1e] transition-all duration-300">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#f7c35f] hover:text-[#1e1e1e] transition-all duration-300">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-display text-xl font-semibold mb-6 text-[#f7c35f] flex items-center gap-2">
              <MapPin className="w-5 h-5" />
              Nuestra Ubicación Exacta
            </h4>
            
            <div className="w-full h-64 rounded-3xl overflow-hidden border border-white/5 shadow-2xl relative">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3730.9412154942953!2d-103.4925762!3d20.7531475!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8428a9291166649d%3A0x6b447883a45f9498!2sCarr.%20a%20Colotl%C3%A1n%204.5%2C%20Tesist%C3%A1n%2C%2045200%20Zapopan%2C%20Jal.!5e0!3m2!1ses-419!2smx!4v1712959600000!5m2!1ses-419!2smx" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Ubicación de Avícola Agaves Mx"
              ></iframe>
            </div>
          </div>

          <div>
            <h4 className="font-display text-xl font-semibold mb-6">Contáctanos</h4>
            <ul className="space-y-5">
              {footerLinks.contacto.map((link, index) => (
                <li key={index}>
                  <div className="flex items-start gap-4 text-white/70">
                    <div className="mt-1 w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center">
                      {link.icon && <link.icon className="w-5 h-5 text-[#f7c35f]" />}
                    </div>
                    <div>
                      <span className="block text-white font-medium">{link.label}</span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <button
              onClick={handleWhatsAppClick}
              className="mt-8 w-full flex items-center justify-center gap-3 bg-green-600 text-white px-6 py-4 rounded-2xl font-bold hover:bg-green-500 transition-all duration-300 shadow-lg"
            >
              <MessageCircle className="w-6 h-6" />
              WhatsApp Business
            </button>
          </div>
        </div>

        <div className="border-t border-white/10 mt-16 pt-8 text-center md:text-left">
          <p className="text-white/40 text-sm">
            © {new Date().getFullYear()} Agaves Mx - Gallinas Ponedoras. Carretera a Colotlán KM 4.5, Tesistán, 45200 Zapopan, Jal., México.
          </p>
        </div>
      </div>
    </footer>
  );
}