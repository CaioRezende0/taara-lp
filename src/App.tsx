/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useScroll, useTransform, AnimatePresence } from "motion/react";
import { ArrowRight, Menu, X, Linkedin, Youtube, Twitter, Mail, Zap, Shield, Cpu, Globe } from "lucide-react";
import { useState, useRef } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/70 backdrop-blur-xl border-b border-gray-100/50">
      <div className="container-custom py-4 flex items-center justify-between">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-12"
        >
          <div className="text-2xl font-bold tracking-tighter flex items-center gap-1 group cursor-pointer">
            <span className="text-black group-hover:text-blue-600 transition-colors duration-300">taara</span>
            <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse"></div>
          </div>
          <div className="hidden md:flex items-center gap-8 text-[13px] font-semibold text-gray-500 uppercase tracking-widest">
            <a href="#" className="hover:text-black transition-colors relative group">
              Produto
              <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-blue-500 transition-all group-hover:w-full"></span>
            </a>
            <a href="#" className="hover:text-black transition-colors relative group">
              Sobre
              <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-blue-500 transition-all group-hover:w-full"></span>
            </a>
            <a href="#" className="hover:text-black transition-colors relative group">
              Notícias
              <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-blue-500 transition-all group-hover:w-full"></span>
            </a>
            <a href="#" className="hover:text-black transition-colors relative group">
              Carreiras
              <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-blue-500 transition-all group-hover:w-full"></span>
            </a>
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="hidden md:flex items-center gap-6"
        >
          <button className="text-sm font-bold text-gray-500 hover:text-black transition-colors">Login</button>
          <button className="bg-black text-white px-6 py-2.5 rounded-full text-sm font-bold hover:bg-blue-600 hover:shadow-lg hover:shadow-blue-200 transition-all duration-300">
            Contato
          </button>
        </motion.div>

        <button className="md:hidden p-2" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-gray-100 overflow-hidden"
          >
            <div className="px-6 py-8 flex flex-col gap-6">
              <a href="#" className="text-lg font-bold">Produto</a>
              <a href="#" className="text-lg font-bold">Sobre</a>
              <a href="#" className="text-lg font-bold">Notícias</a>
              <a href="#" className="text-lg font-bold">Carreiras</a>
              <div className="flex flex-col gap-4 pt-6 border-t border-gray-100">
                <button className="text-lg font-bold text-left">Login</button>
                <button className="bg-black text-white px-6 py-4 rounded-2xl font-bold w-full">
                  Contato
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section ref={containerRef} className="relative pt-40 pb-20 overflow-hidden min-h-screen flex flex-col items-center justify-center">
      {/* Decorative background elements */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-50 rounded-full blur-[120px] -z-10 animate-pulse-soft"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-50 rounded-full blur-[120px] -z-10 animate-pulse-soft" style={{ animationDelay: '2s' }}></div>

      <div className="container-custom text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-blue-50 text-blue-600 text-[11px] font-bold uppercase tracking-[0.2em] mb-8">
            O Futuro da Conectividade
          </span>
          <h1 className="text-5xl md:text-8xl font-bold mb-8 max-w-5xl mx-auto leading-[1.1] tracking-tight text-gradient">
            Humanos prosperam com a conexão.
          </h1>
          <p className="text-xl md:text-2xl text-gray-500 max-w-3xl mx-auto mb-16 leading-relaxed font-light">
            Ainda assim, bilhões carecem de conectividade confiável. Taara ilumina o caminho, oferecendo conectividade óptica <span className="text-blue-600 font-medium">ultrarrápida</span> e abundante.
          </p>
        </motion.div>
        
        <motion.div 
          style={{ y, opacity }}
          className="relative max-w-4xl mx-auto group"
        >
          <div className="absolute -inset-4 bg-gradient-to-b from-blue-500/10 to-transparent rounded-[3rem] blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
          <img 
            src="https://picsum.photos/seed/taara-device-v2/1200/800" 
            alt="Taara Lightbridge Device" 
            className="w-full h-auto rounded-[2.5rem] shadow-[0_32px_64px_-12px_rgba(0,0,0,0.1)] relative z-10 border border-white/20"
            referrerPolicy="no-referrer"
          />
          
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="absolute -left-16 top-1/3 max-w-xs text-left hidden xl:block z-20"
          >
            <div className="glass-card p-8 rounded-3xl shadow-2xl shadow-blue-900/5">
              <span className="text-[10px] font-bold text-blue-500 uppercase tracking-[0.2em] block mb-3">Introduzindo</span>
              <h2 className="text-3xl font-bold mb-4">Taara Lightbridge</h2>
              <p className="text-sm text-gray-500 leading-relaxed mb-6">
                Usando luz para estender a rede global. Preenchendo lacunas onde a fibra não chega.
              </p>
              <button className="group flex items-center gap-3 text-sm font-bold hover:text-blue-600 transition-colors">
                Conheça o Lightbridge <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

const Features = () => {
  const features = [
    {
      icon: <Zap className="text-blue-500" size={24} />,
      label: "VELOCIDADE",
      title: "Conecte-se mais longe e mais rápido.",
      desc: "Velocidades de até 20 Gbps em distâncias de até 20 km — com latência menor que a fibra óptica tradicional."
    },
    {
      icon: <Globe className="text-blue-500" size={24} />,
      label: "ESTABILIDADE",
      title: "Mantenha a conexão sempre ativa.",
      desc: "Nossa arquitetura híbrida e taxa adaptativa garantem estabilidade mesmo em condições atmosféricas adversas."
    },
    {
      icon: <Cpu className="text-blue-500" size={24} />,
      label: "CONFIGURAÇÃO",
      title: "Instalação em tempo recorde.",
      desc: "Concluída em horas, sem necessidade de escavações, licenciamento de espectro ou obras civis complexas."
    },
    {
      icon: <Shield className="text-blue-500" size={24} />,
      label: "SEGURANÇA",
      title: "Privacidade de nível militar.",
      desc: "Conexões ópticas ponto-a-ponto inerentemente seguras e protegidas contra interceptações e ameaças externas."
    }
  ];

  return (
    <section className="py-32 bg-white relative overflow-hidden">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-20 gap-y-24">
          {features.map((f, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group"
            >
              <div className="mb-8 w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500">
                {f.icon}
              </div>
              <span className="text-[11px] font-bold text-blue-400 uppercase tracking-[0.2em] block mb-4">{f.label}</span>
              <h3 className="text-3xl font-bold mb-6 group-hover:text-blue-600 transition-colors duration-300">{f.title}</h3>
              <p className="text-lg text-gray-500 leading-relaxed font-light">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ValueProp = () => {
  const cards = [
    {
      title: "Backhaul de alta largura de banda.",
      desc: "Aumente as redes de rádio onde as demandas de dados são críticas.",
      img: "https://picsum.photos/seed/tower-v2/800/600"
    },
    {
      title: "Conectividade urbana de última milha.",
      desc: "Conecte universidades, hospitais e empresas em minutos.",
      img: "https://picsum.photos/seed/city-v2/800/600"
    },
    {
      title: "Terrenos desafiadores.",
      desc: "Supere montanhas e rios sem a necessidade de cabos físicos.",
      img: "https://picsum.photos/seed/valley-v2/800/600"
    },
    {
      title: "Resiliência de rede.",
      desc: "Backup instantâneo para fibra em caso de interrupções.",
      img: "https://picsum.photos/seed/network-v2/800/600"
    }
  ];

  return (
    <section className="py-32 bg-gray-50/50">
      <div className="container-custom">
        <div className="max-w-4xl mb-24">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-bold mb-8 leading-tight"
          >
            Taara vai onde outros <span className="text-blue-600 italic">não conseguem.</span>
          </motion.h2>
          <p className="text-2xl text-gray-400 font-light leading-relaxed">
            Escalando em todos os mercados — do centro de Mumbai à zona rural do Missouri. Nossa tecnologia oferece conectividade para as pessoas onde quer que estejam.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {cards.map((c, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group bg-white rounded-[2rem] overflow-hidden shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500"
            >
              <div className="h-56 overflow-hidden">
                <img src={c.img} alt={c.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" referrerPolicy="no-referrer" />
              </div>
              <div className="p-8">
                <h4 className="text-xl font-bold mb-4 leading-tight group-hover:text-blue-600 transition-colors">{c.title}</h4>
                <p className="text-sm text-gray-500 leading-relaxed font-light">{c.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Mission = () => (
  <section className="py-40 bg-white text-center relative overflow-hidden">
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-50 via-transparent to-transparent opacity-60 -z-10"></div>
    <div className="container-custom max-w-4xl">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-4xl md:text-7xl font-bold mb-10 tracking-tighter">Levando a luz mais longe.</h2>
        <p className="text-xl md:text-2xl text-gray-500 leading-relaxed mb-12 font-light">
          Pioneiros na próxima geração de conectividade. Trazendo a inovação da luz para novas indústrias e setores globais.
        </p>
        <button className="bg-black text-white px-12 py-5 rounded-full text-sm font-bold hover:bg-blue-600 hover:shadow-xl hover:shadow-blue-200 transition-all duration-300">
          Explore nossa visão
        </button>
      </motion.div>
    </div>
  </section>
);

const BornAtX = () => (
  <section className="py-32 bg-white">
    <div className="container-custom">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-[11px] font-bold text-blue-500 uppercase tracking-[0.3em] block mb-6">HERANÇA</span>
          <h2 className="text-5xl md:text-6xl font-bold mb-8 leading-tight">Nascido no X.</h2>
          <p className="text-2xl text-gray-400 font-light mb-10">A Fábrica de Moonshots do Google.</p>
          <div className="space-y-6 text-lg text-gray-500 font-light leading-relaxed">
            <p>Começamos no X, onde combinamos expertise multidisciplinar para enfrentar os desafios de conectividade mais difíceis do mundo.</p>
            <p>Hoje, implantamos nossa tecnologia em mais de uma dúzia de países, expandindo o acesso a uma conectividade rápida e acessível.</p>
          </div>
        </motion.div>
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="rounded-[3rem] overflow-hidden shadow-2xl relative group"
        >
          <div className="absolute inset-0 bg-blue-600/10 group-hover:bg-transparent transition-colors duration-500"></div>
          <img 
            src="https://picsum.photos/seed/google-x-v2/1000/800" 
            alt="Google X Team" 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            referrerPolicy="no-referrer"
          />
        </motion.div>
      </div>
    </div>
  </section>
);

const LatestStories = () => {
  const stories = [
    {
      category: "BLOG",
      title: "Resiliência na Velocidade da Luz",
      desc: "Soluções para operadoras e empresas nos EUA com StarTouch.",
      img: "https://picsum.photos/seed/story-v2-1/800/600"
    },
    {
      category: "MÍDIA",
      title: "Lasers Invisíveis e a Exclusão Digital",
      desc: "Joe Supan da CNET explora o futuro das torres de celular.",
      img: "https://picsum.photos/seed/story-v2-2/800/600"
    },
    {
      category: "MÍDIA",
      title: "Óptica de Espaço Livre: O Game Changer",
      desc: "Como o BEAD abre portas para redes de próxima geração.",
      img: "https://picsum.photos/seed/story-v2-3/800/600"
    },
    {
      category: "BLOG",
      title: "Lançando Luz sobre a Última Milha",
      desc: "Garantindo sucesso e fechando a lacuna de conectividade.",
      img: "https://picsum.photos/seed/story-v2-4/800/600"
    }
  ];

  return (
    <section className="py-32 bg-gray-50/30">
      <div className="container-custom">
        <div className="flex items-end justify-between mb-16">
          <div>
            <span className="text-[11px] font-bold text-blue-500 uppercase tracking-[0.3em] block mb-4">CONTEÚDO</span>
            <h2 className="text-4xl font-bold">Últimas Histórias</h2>
          </div>
          <button className="hidden sm:flex items-center gap-2 text-sm font-bold hover:text-blue-600 transition-colors">
            Ver tudo <ArrowRight size={18} />
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {stories.map((s, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="rounded-3xl overflow-hidden mb-8 aspect-[4/3] shadow-lg group-hover:shadow-2xl transition-all duration-500">
                <img src={s.img} alt={s.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" referrerPolicy="no-referrer" />
              </div>
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] block mb-4">{s.category}</span>
              <h4 className="text-xl font-bold mb-4 group-hover:text-blue-600 transition-colors leading-tight">{s.title}</h4>
              <p className="text-sm text-gray-500 mb-6 font-light line-clamp-2 leading-relaxed">{s.desc}</p>
              <div className="w-8 h-[2px] bg-gray-200 group-hover:w-full group-hover:bg-blue-500 transition-all duration-500"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Pricing = () => (
  <section className="py-32">
    <div className="container-custom">
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-black rounded-[4rem] p-12 md:p-32 text-center overflow-hidden relative group"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 via-transparent to-purple-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
        <div className="relative z-10 max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-7xl font-bold mb-6 text-white tracking-tight">Preços flexíveis.</h2>
          <h2 className="text-4xl md:text-7xl font-bold mb-10 text-blue-500 tracking-tight">Parceiros dedicados.</h2>
          <p className="text-xl text-gray-400 mb-12 font-light leading-relaxed">
            Nossos modelos não deixam ninguém para trás. Faremos parceria com você para encontrar soluções personalizadas para seus desafios.
          </p>
          <button className="bg-white text-black px-12 py-5 rounded-full text-sm font-bold hover:bg-blue-500 hover:text-white transition-all duration-300">
            Fale com um especialista
          </button>
        </div>
      </motion.div>
    </div>
  </section>
);

const Footer = () => {
  return (
    <footer className="bg-white pt-32 pb-16 border-t border-gray-100">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 mb-32">
          <div>
            <h3 className="text-4xl font-bold mb-8 tracking-tight">Mantenha contato.</h3>
            <p className="text-lg text-gray-500 mb-10 max-w-md font-light">
              Receba atualizações sobre nossos marcos técnicos e ideias em tecnologia fotônica.
            </p>
            <form className="flex flex-col sm:flex-row gap-4 mb-8">
              <input 
                type="email" 
                placeholder="Endereço de e-mail" 
                className="flex-1 bg-gray-50 border border-gray-100 rounded-2xl px-8 py-4 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all"
              />
              <button className="bg-black text-white px-10 py-4 rounded-2xl font-bold hover:bg-blue-600 transition-all shadow-lg shadow-black/5">
                Enviar
              </button>
            </form>
            <div className="flex items-start gap-4">
              <input type="checkbox" id="terms" className="mt-1.5 accent-blue-600" />
              <label htmlFor="terms" className="text-xs text-gray-400 leading-relaxed font-light">
                Eu concordo em receber comunicações da Taara. Ao se inscrever, você concorda com nossa <a href="#" className="text-blue-500 hover:underline">Política de Privacidade</a> e <a href="#" className="text-blue-500 hover:underline">Termos de Uso</a>.
              </label>
            </div>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-12">
            <div className="flex flex-col gap-5">
              <span className="text-[11px] font-bold text-gray-400 uppercase tracking-[0.2em]">LINKS</span>
              <a href="#" className="text-sm font-medium text-gray-500 hover:text-blue-600 transition-colors">Início</a>
              <a href="#" className="text-sm font-medium text-gray-500 hover:text-blue-600 transition-colors">Produto</a>
              <a href="#" className="text-sm font-medium text-gray-500 hover:text-blue-600 transition-colors">Sobre</a>
              <a href="#" className="text-sm font-medium text-gray-500 hover:text-blue-600 transition-colors">Notícias</a>
              <a href="#" className="text-sm font-medium text-gray-500 hover:text-blue-600 transition-colors">Carreiras</a>
            </div>
            <div className="flex flex-col gap-5">
              <span className="text-[11px] font-bold text-gray-400 uppercase tracking-[0.2em]">SOCIAL</span>
              <a href="#" className="text-sm font-medium text-gray-500 hover:text-blue-600 transition-colors flex items-center gap-3"><Linkedin size={18} /> LinkedIn</a>
              <a href="#" className="text-sm font-medium text-gray-500 hover:text-blue-600 transition-colors flex items-center gap-3"><Youtube size={18} /> YouTube</a>
              <a href="#" className="text-sm font-medium text-gray-500 hover:text-blue-600 transition-colors flex items-center gap-3"><Twitter size={18} /> X</a>
            </div>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row items-center justify-between pt-16 border-t border-gray-100 gap-10">
          <div className="flex items-center gap-2">
            <div className="text-3xl font-bold tracking-tighter">taara</div>
            <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
          </div>
          <div className="flex flex-wrap justify-center gap-10 text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">
            <a href="#" className="hover:text-blue-600 transition-colors">POLÍTICA DE PRIVACIDADE</a>
            <a href="#" className="hover:text-blue-600 transition-colors">PATENTES</a>
            <a href="#" className="hover:text-blue-600 transition-colors">AVISO DE COOKIES</a>
            <a href="#" className="hover:text-blue-600 transition-colors">TERMOS DE USO</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen bg-white selection:bg-blue-100 selection:text-blue-900">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <ValueProp />
        <Mission />
        <BornAtX />
        <LatestStories />
        <Pricing />
      </main>
      <Footer />
    </div>
  );
}
