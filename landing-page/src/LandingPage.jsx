import { motion } from "framer-motion";
import {
  MapPin,
  Calendar,
  Trophy,
  ArrowRight,
  Star,
  Users,
  Zap,
  Fish,
  Anchor,
  Compass,
  Clock,
  Award,
  Target,
  TrendingUp,
  Facebook,
  Instagram,
  Youtube,
} from "lucide-react";

export default function LandingPage() {
  return (
    <div
      className="min-h-screen bg-slate-900 text-white font-montserrat overflow-hidden"
      style={{ backgroundColor: "#0f172a" }}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(120,119,198,0.1),transparent_50%)]"></div>

      <section className="relative flex flex-col items-center justify-center min-h-screen text-center px-4 sm:px-6 z-10 pt-16 sm:pt-20">
        <div className="absolute top-16 sm:top-20 left-4 sm:left-10 w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full blur-xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-16 sm:bottom-20 right-4 sm:right-10 w-24 h-24 sm:w-32 sm:h-32 bg-gradient-to-r from-green-400 to-cyan-500 rounded-full blur-xl opacity-20 animate-pulse delay-1000"></div>

        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative z-10"
        >
          <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20 mb-6 sm:mb-8">
            <Fish className="w-3 h-3 sm:w-4 sm:h-4 text-cyan-400" />
            <span className="text-xs sm:text-sm font-medium text-white">
              Platformă dedicată pescuitului sportiv
            </span>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-6 sm:mb-8"
          >
            <img
              src="/logoCompetitii.png"
              alt="CompetiiMethod Romania Logo"
              className="h-16 sm:h-20 md:h-24 mx-auto drop-shadow-2xl"
            />
          </motion.div>

          <h1 className="text-3xl sm:text-5xl md:text-7xl lg:text-8xl font-black leading-tight mb-4 sm:mb-6 px-2">
            <span style={{ color: "#22d3ee" }} className="text-cyan-400">
              Viitorul
            </span>
            <br />
            <span className="text-white">concursurilor</span>
            <br />
            <span style={{ color: "#34d399" }} className="text-emerald-400">
              de pescuit
            </span>
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
          className="mt-4 sm:mt-6 max-w-3xl text-lg sm:text-xl md:text-2xl text-gray-300 leading-relaxed mb-8 sm:mb-12 px-4"
        >
          Prima platformă din România dedicată exclusiv concursurilor de method
          feeder. Găsește, participă și urcă pe podium la următoarea competiție!
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
          className="flex flex-col sm:flex-row gap-4 items-center px-4"
        >
          <button
            onClick={() =>
              document
                .getElementById("email-signup")
                .scrollIntoView({ behavior: "smooth" })
            }
            className="group relative w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold text-base sm:text-lg rounded-2xl shadow-2xl hover:shadow-cyan-500/25 transition-all duration-300 transform hover:scale-105 hover:-translate-y-1"
          >
            <span className="flex items-center justify-center gap-3">
              🎣 Fii printre primii concurenți
              <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform duration-300" />
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-2xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>
          </button>

          <div className="flex items-center gap-2 text-gray-400">
            <Users className="w-4 h-4 sm:w-5 sm:h-5" />
            <span className="text-xs sm:text-sm">100+ pescari înscriși</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.9, ease: "easeOut" }}
          className="mt-8 sm:mt-12 flex flex-wrap justify-center gap-4 sm:gap-6 text-xs sm:text-sm text-gray-400 px-4"
        >
          <div className="flex items-center gap-2">
            <Star className="w-3 h-3 sm:w-4 sm:h-4 text-yellow-400 fill-current" />
            <span>Platformă inovatoare</span>
          </div>
          <div className="flex items-center gap-2">
            <Trophy className="w-3 h-3 sm:w-4 sm:h-4 text-yellow-400" />
            <span>Concursuri din toată România</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="w-3 h-3 sm:w-4 sm:h-4 text-cyan-400" />
            <span>Locații exclusive</span>
          </div>
        </motion.div>
      </section>

      {/* URGENCY BANNER */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="relative py-6 sm:py-8 px-4 sm:px-6 z-10"
      >
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-r from-orange-500/20 to-red-500/20 backdrop-blur-xl p-4 sm:p-6 rounded-2xl border border-orange-500/30 text-center">
            <div className="flex items-center justify-center gap-2 sm:gap-3 mb-3">
              <Clock className="w-5 h-5 sm:w-6 sm:h-6 text-orange-400" />
              <span className="text-orange-300 font-semibold text-base sm:text-lg">
                Intră pe lista de așteptare!
              </span>
            </div>
            <p className="text-white text-base sm:text-lg">
              Fii printre primii pescari care descoperă platforma și primește{" "}
              <span className="font-bold text-orange-300">ACCES VIP</span> la
              lansare!
            </p>
            <div className="mt-3 sm:mt-4 text-xs sm:text-sm text-orange-200">
              <button
                onClick={() =>
                  document
                    .getElementById("email-signup")
                    .scrollIntoView({ behavior: "smooth" })
                }
                className="font-bold hover:text-orange-300 transition-colors duration-300 cursor-pointer"
              >
                Înscrie-te acum
              </button>
            </div>
          </div>
        </div>
      </motion.section>

      {/* HOW IT WORKS */}
      <section className="relative py-16 sm:py-24 px-4 sm:px-6 z-10">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12 sm:mb-16"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6 text-white">
              Cum funcționează
            </h2>
            <p className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto px-4">
              Trei pași simpli pentru a descoperi și participa la concursurile
              tale preferate de method feeder
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6 sm:gap-8">
            {[
              {
                icon: MapPin,
                title: "Descoperă locațiile",
                description:
                  "Explorează bălțile și lacurile din România cu filtre pentru concursurile de method feeder.",
                color: "from-cyan-500 to-blue-600",
                benefit: "GPS exact + imagini + recenzii",
              },
              {
                icon: Calendar,
                title: "Vezi concursurile",
                description:
                  "Găsește rapid toate competițiile de method feeder programate cu notificări în timp real.",
                color: "from-emerald-500 to-cyan-600",
                benefit: "Notificări în timp real",
              },
              {
                icon: Trophy,
                title: "Participă & câștigă",
                description:
                  "Intră în contact cu organizatorii, rezervă-ți locul și concurează pentru premii valoroase.",
                color: "from-purple-500 to-pink-600",
                benefit: "Rezervări instant",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="group relative"
              >
                <div className="relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl p-6 sm:p-8 rounded-3xl border border-white/20 shadow-2xl hover:shadow-white/10 transition-all duration-500 transform hover:scale-105 hover:-translate-y-2">
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${item.color} rounded-3xl opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
                  ></div>

                  <div
                    className={`inline-flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br ${item.color} rounded-2xl mb-4 sm:mb-6 shadow-lg`}
                  >
                    <item.icon className="w-7 h-7 sm:w-8 sm:h-8 text-white" />
                  </div>

                  <h3 className="font-bold text-xl sm:text-2xl mb-3 sm:mb-4 text-white group-hover:text-cyan-400 transition-all duration-500">
                    {item.title}
                  </h3>

                  <p className="text-gray-300 leading-relaxed mb-3 sm:mb-4 text-sm sm:text-base">
                    {item.description}
                  </p>

                  <div className="inline-flex items-center gap-2 px-2 sm:px-3 py-1 bg-white/10 rounded-full text-xs sm:text-sm text-cyan-300 font-medium">
                    <Target className="w-3 h-3" />
                    {item.benefit}
                  </div>

                  <div className="absolute -bottom-2 -right-2 w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-br from-white/20 to-white/10 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* METHOD FEEDER SECTION */}
      <section className="relative py-16 sm:py-24 px-4 sm:px-6 z-10">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12 sm:mb-16"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6 text-white">
              Method Feeder
            </h2>
            <p className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto px-4">
              Platforma noastră se concentrează pe concursurile de method feeder
              din România
            </p>
          </motion.div>

          <div className="grid md:grid-cols-1 gap-6 max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-xl p-8 sm:p-10 rounded-3xl border border-white/20 hover:border-cyan-400/30 transition-all duration-300"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-orange-500 to-red-600 rounded-2xl mb-6 sm:mb-8 shadow-lg">
                <Anchor className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
              </div>
              <h3 className="font-bold text-2xl sm:text-3xl mb-4 sm:mb-6 text-white">
                Concursuri Method Feeder
              </h3>
              <p className="text-gray-300 text-base sm:text-lg leading-relaxed mb-6 sm:mb-8">
                Găsește toate competițiile de method feeder din România într-un
                singur loc: programe, locații, organizatori și premii atractive.
                Tot ce trebuie să știi pentru a participa este aici.
              </p>

              <div className="grid sm:grid-cols-3 gap-4 mb-6">
                <div className="text-center p-3 bg-white/5 rounded-xl">
                  <div className="text-2xl mb-2">🎯</div>
                  <div className="text-cyan-400 text-sm font-medium">
                    Concursuri Regulate
                  </div>
                </div>
                <div className="text-center p-3 bg-white/5 rounded-xl">
                  <div className="text-2xl mb-2">🗺️</div>
                  <div className="text-cyan-400 text-sm font-medium">
                    Locații Selectate
                  </div>
                </div>
                <div className="text-center p-3 bg-white/5 rounded-xl">
                  <div className="text-2xl mb-2">🏆</div>
                  <div className="text-cyan-400 text-sm font-medium">
                    Premii Importante
                  </div>
                </div>
              </div>

              <div className="text-center">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-full border border-cyan-500/30">
                  <span className="text-cyan-300 text-sm font-medium">
                    Platformă dedicată exclusiv competițiilor de method feeder
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* WHY JOIN */}
      <section className="relative py-16 sm:py-24 px-4 sm:px-6 z-10">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12 sm:mb-16"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6 text-white">
              De ce să te înscrii?
            </h2>
            <p className="text-lg sm:text-xl text-gray-400 px-4">
              Beneficii exclusive pentru pescarii de method feeder
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl p-6 sm:p-8 md:p-12 rounded-3xl border border-white/20 shadow-2xl"
          >
            <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
              <div className="space-y-4 sm:space-y-6">
                {[
                  "🎯 Acces la prima platformă dedicată competițiilor de method feeder din România",
                  "📅 Nu mai ratezi niciun concurs de method feeder aproape de tine",
                  "🏆 Premii și recunoaștere – informații despre competiții cu premii valoroase și oportunități de participare",
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-start gap-3 sm:gap-4"
                  >
                    <div className="w-2 h-2 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full mt-2 sm:mt-3 flex-shrink-0"></div>
                    <p className="text-base sm:text-lg text-gray-200 leading-relaxed">
                      {item}
                    </p>
                  </motion.div>
                ))}
              </div>

              <div className="space-y-4 sm:space-y-6">
                {[
                  "🚀 Notificări în timp real pentru concursuri noi de method feeder",
                  "💎 Informații complete și actualizate despre concursuri – programe, locații și reguli, toate la un loc",
                  "🌟 Comunitate de pescari pasionați de method feeder",
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-start gap-3 sm:gap-4"
                  >
                    <div className="w-2 h-2 bg-gradient-to-r from-emerald-400 to-cyan-500 rounded-full mt-2 sm:mt-3 flex-shrink-0"></div>
                    <p className="text-base sm:text-lg text-gray-200 leading-relaxed">
                      {item}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
              className="mt-8 sm:mt-12 text-center"
            >
              <button
                onClick={() =>
                  document
                    .getElementById("email-signup")
                    .scrollIntoView({ behavior: "smooth" })
                }
                className="group relative w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-emerald-500 to-cyan-600 hover:from-emerald-400 hover:to-cyan-500 text-white font-bold text-base sm:text-lg rounded-2xl shadow-2xl hover:shadow-emerald-500/25 transition-all duration-300 transform hover:scale-105"
              >
                <span className="flex items-center justify-center gap-3">
                  <Zap className="w-4 h-4 sm:w-5 sm:h-5" />
                  Înscrie-te acum gratuit
                  <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform duration-300" />
                </span>
              </button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* PLATFORM FEATURES */}
      <section className="relative py-16 sm:py-24 px-4 sm:px-6 z-10">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12 sm:mb-16"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6 text-white">
              Ce vei găsi pe platformă
            </h2>
            <p className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto px-4">
              Descoperă funcționalitățile care vor transforma experiența ta de
              pescuit
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-4 sm:gap-6">
            {[
              {
                icon: "🎯",
                title: "Concursuri Organizate",
                description:
                  "Găsește rapid toate concursurile de pescuit din zona ta, cu detalii complete și programe actualizate.",
                feature: "Programe detaliate",
              },
              {
                icon: "🗺️",
                title: "Hărți Interactive",
                description:
                  "Explorează locațiile de pescuit cu hărți detaliate, fotografii și informații despre acces.",
                feature: "GPS + Imagini",
              },
              {
                icon: "📱",
                title: "Notificări Inteligente",
                description:
                  "Primește alerte pentru concursuri noi, modificări de program și oportunități exclusive.",
                feature: "Actualizări în timp real",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-xl p-4 sm:p-6 rounded-2xl border border-white/20"
              >
                <div className="text-3xl sm:text-4xl mb-3 sm:mb-4">
                  {item.icon}
                </div>
                <h3 className="font-bold text-lg sm:text-xl mb-2 sm:mb-3 text-white">
                  {item.title}
                </h3>
                <p className="text-gray-300 text-xs sm:text-sm leading-relaxed mb-2 sm:mb-3">
                  {item.description}
                </p>
                <div className="text-cyan-400 text-xs sm:text-sm font-medium">
                  {item.feature}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* EMAIL SIGNUP FORM */}
      <section
        id="email-signup"
        className="relative py-16 sm:py-24 px-4 sm:px-6 z-10"
      >
        <div className="max-w-2xl mx-auto">
          <div className="bg-gradient-to-br from-cyan-500/20 to-blue-500/20 backdrop-blur-xl p-6 sm:p-8 rounded-3xl border border-cyan-500/30 text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl mb-4 sm:mb-6 shadow-lg">
              <Users className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
            </div>
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold mb-3 sm:mb-4 text-white">
              Fii primul la informații!
            </h3>
            <p className="text-gray-300 text-base sm:text-lg mb-6 sm:mb-8">
              Înscrie-te pentru a primi notificări despre lansarea platformei și
              concursurile de method feeder
            </p>

            <form className="flex flex-col sm:flex-row gap-3 sm:gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Adresa ta de email"
                className="flex-1 px-4 sm:px-6 py-3 sm:py-4 bg-white/10 border border-white/20 rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition-all duration-300"
                required
              />
              <button
                type="submit"
                className="px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold rounded-2xl shadow-lg hover:shadow-cyan-500/25 transition-all duration-300 transform hover:scale-105"
              >
                Înscrie-te
              </button>
            </form>

            <p className="text-xs sm:text-sm text-gray-400 mt-4 sm:mt-6">
              🔒 Protejăm confidențialitatea ta • 📧 Fără spam • 🚫 Poți să te
              dezabonezi oricând
            </p>
          </div>
        </div>
      </section>

      <footer className="relative py-8 sm:py-12 px-4 sm:px-6 z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-xl p-6 sm:p-8 rounded-3xl border border-white/20"
          >
            <p className="text-gray-400 mb-4 sm:mb-6 text-sm sm:text-base">
              © 2025 Competitii Method România. Toate drepturile rezervate.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4 sm:gap-8">
              {[
                {
                  name: "Facebook",
                  icon: <Facebook className="w-5 h-5" />,
                  color: "hover:text-blue-400",
                },
                {
                  name: "Instagram",
                  icon: <Instagram className="w-5 h-5" />,
                  color: "hover:text-pink-400",
                },
                {
                  name: "YouTube",
                  icon: <Youtube className="w-5 h-5" />,
                  color: "hover:text-red-400",
                },
              ].map((social, index) => (
                <motion.a
                  key={index}
                  href="#"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className={`flex items-center gap-2 px-3 sm:px-4 py-2 bg-white/10 hover:bg-white/20 rounded-xl border border-white/20 transition-all duration-300 hover:border-cyan-400/50 group ${social.color}`}
                >
                  <span className="text-gray-300 group-hover:text-current transition-colors duration-300">
                    {social.icon}
                  </span>
                  <span className="text-gray-300 group-hover:text-current transition-colors duration-300 text-sm sm:text-base">
                    {social.name}
                  </span>
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>
      </footer>
    </div>
  );
}
