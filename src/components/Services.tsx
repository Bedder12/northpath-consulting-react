import { motion } from "framer-motion";
import heroImg from "../assets/office.webp";
import { 
  Briefcase, 
  Users, 
  LineChart 
} from "lucide-react";

export default function Services() {
  return (
    <section className="bg-white text-gray-800">

      {/* HERO BANNER */}
      <div className="relative h-[50vh] w-full overflow-hidden">
        <img
          src={heroImg}
          className="absolute inset-0 w-full h-full object-cover"
          alt="NorthPath Consulting"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 via-blue-900/40 to-transparent"></div>

        <div className="relative max-w-6xl mx-auto px-6 h-full flex items-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            className="max-w-3xl"
          >
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white leading-tight">
              Våra tjänster
            </h1>

            <p className="mt-4 text-lg text-blue-100 max-w-2xl">
              Vi stärker företag med rätt kompetens, kvalificerade och välrenommerade
              kandidater som skapar värde från dag ett.
            </p>
          </motion.div>
        </div>
      </div>

      {/* SERVICE CARDS — UPDATED FOR ECONOMY ONLY */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
          Våra kärnområden
        </h2>

        <p className="text-center text-gray-600 max-w-2xl mx-auto mb-16">
          Våra tjänster är utformade för att skapa både kortsiktigt och långsiktigt värde, 
          trygghet och tillväxt. Vi matchar er med kandidater som har rätt kompetens, 
          erfarenhet och förståelse för er verksamhet.
        </p>

        <div className="grid md:grid-cols-3 gap-10">
          {[
            {
              icon: <Briefcase size={42} className="text-blue-700" />,
              title: "Konsultuthyrning (Interim)",
              desc: 
                "Kvalificerade och erfarna konsulter som snabbt kan stärka er organisation, oavsett om behovet är tillfälligt, långsiktigt eller affärskritiskt."
            },
            {
              icon: <Users size={42} className="text-blue-700" />,
              title: "Rekrytering",
              desc: 
                "Vi ser till att rätt kandidat hamnar på rätt plats, med kompetens, prestation och affärsförståelse som matchar era mål."
            },
            {
              icon: <LineChart size={42} className="text-blue-700" />,
              title: "Strategi och rådgivning",
              desc: 
                "Stärk styrningen och skapa en hållbar strategi genom rådgivning, analys och rätt kompetens."
            }
          ].map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.15, duration: 0.5 }}
              className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition border border-gray-100"
            >
              <div className="mb-6">{service.icon}</div>
              <h3 className="text-2xl font-semibold text-blue-800 mb-3">
                {service.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {service.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* PROCESS SECTION — UPDATED PER CUSTOMER REQUIREMENTS */}
      <div className="bg-blue-50 py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-12">
            Så arbetar vi
          </h2>

          <div className="grid md:grid-cols-3 gap-12 text-left">
            {[
              {
                step: "1",
                title: "Behovsanalys",
                desc: 
                  "Vi börjar med att förstå ert faktiska behov när det gäller nivå, kompetens och erfarenhet. Tillsammans definierar vi vilken förstärkning som krävs för att skapa trygghet, stabilitet och värde i er verksamhet."
              },
              {
                step: "2",
                title: "Matchning och urval",
                desc: 
                  "Vi identifierar och presenterar kvalificerade kandidater med rätt kompetens och bakgrund. Våra konsulter och kandidater har ofta akademiska meriter och relevant erfarenhet från ledande verksamheter inom sina respektive områden."
              },
              {
                step: "3",
                title: "Leverans och partnerskap",
                desc: 
                  "När uppdraget startar följer vi upp kontinuerligt och säkerställer att rätt resultat uppnås. Vi arbetar nära både kund och kandidat för att bygga ett långsiktigt och hållbart samarbete."
              }
            ].map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.2, duration: 0.6 }}
                className="bg-white p-8 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition"
              >
                <div className="text-blue-700 text-4xl font-extrabold mb-4">
                  {step.step}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {step.title}
                </h3>
                <p className="text-gray-600">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA SECTION — UPDATED */}
      <div className="max-w-6xl mx-auto px-6 py-20 text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">
          Behöver ni stärka er organisation?
        </h2>

        <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-10">
          Oavsett om ni behöver en interimslösning snabbt eller planerar en långsiktig rekrytering
          hjälper vi er att hitta rätt kompetens.
        </p>

        <a
          href="/contact"
          className="inline-block bg-blue-700 hover:bg-blue-800 text-white px-10 py-4 rounded-lg shadow-md text-lg font-semibold transition"
        >
          Kontakta oss
        </a>
      </div>

    </section>
  );
}
