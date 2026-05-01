/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Phone, 
  MessageCircle, 
  Send, 
  ExternalLink, 
  Camera, 
  Video, 
  PenTool, 
  Play,
  Heart,
  ChevronDown
} from 'lucide-react';

export default function App() {
  const [showSupport, setShowSupport] = useState(false);

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: "easeOut" }
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#121212] relative selection:bg-white/20">
      {/* Premium background accent */}
      <div className="fixed inset-0 pointer-events-none opacity-20">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-white/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-white/5 blur-[120px] rounded-full" />
      </div>

      <main className="max-w-6xl mx-auto px-6 py-12 lg:py-24 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24">
          
          {/* LEFT COLUMN */}
          <motion.div 
            className="lg:col-span-4 space-y-8"
            initial="initial"
            animate="animate"
            variants={fadeIn}
          >
            <div className="space-y-2">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter text-white uppercase leading-none">
                Александр В.<br />Люцко
              </h1>
              <div className="h-1 w-12 bg-white/20" />
            </div>

            {/* PORTRAIT PHOTO */}
            <motion.div 
              className="relative aspect-[3/4] overflow-hidden rounded-sm glass-panel group"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.4 }}
            >
              <img 
                src="/portrait.jpg" 
                alt="Александр В. Люцко"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover grayscale md:grayscale-0 lg:grayscale brightness-90 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </motion.div>
          </motion.div>

          {/* RIGHT COLUMN */}
          <div className="lg:col-span-8 space-y-16">
            
            {/* QUOTE */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative p-8 border-l-2 border-white/10 italic"
            >
              <p className="text-xl md:text-2xl text-gray-400 font-light leading-relaxed">
                «Путь в тысячи километров начинается с первого шага»
              </p>
              <span className="block mt-4 text-sm tracking-widest uppercase text-white/40">— Лао-цзы</span>
            </motion.div>

            {/* MY STORY */}
            <motion.section 
              className="space-y-6"
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              variants={fadeIn}
            >
              <div className="flex items-center gap-4">
                <h2 className="text-xs tracking-[0.3em] font-bold text-white/40 uppercase">Моя история</h2>
                <div className="h-px flex-1 bg-white/5" />
              </div>
              <div className="space-y-4 text-lg text-gray-400 leading-relaxed max-w-2xl">
                <p>
                  Моя профессиональная история начиналась в сфере строительства и реставрации. 
                  В 2021 году жизнь изменилась, открыв путь к новой профессии.
                </p>
                <p>
                  Графический дизайн позволяет находить визуальные решения для задач разного уровня сложности. 
                  Опыт в строительстве научил меня вниманию к деталям и умению доводить работу до конечного результата.
                </p>
                <p>
                  Эти качества я перенёс в дизайн. Я открыт к новым задачам и продолжаю развиваться в выбранном направлении.
                </p>
              </div>
            </motion.section>

            {/* SERVICES */}
            <motion.section 
              className="space-y-8"
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              variants={staggerContainer}
            >
              <div className="flex items-center gap-4">
                <h2 className="text-xs tracking-[0.3em] font-bold text-white/40 uppercase">Чем я занимаюсь</h2>
                <div className="h-px flex-1 bg-white/5" />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  { icon: Camera, text: "Реставрация фотографий и их анимация" },
                  { icon: Video, text: "Монтаж видеоматериалов" },
                  { icon: PenTool, text: "Разработка и анимация логотипа" },
                  { icon: Play, text: "Создание рекламных роликов" }
                ].map((service, idx) => (
                  <motion.div 
                    key={idx}
                    variants={fadeIn}
                    className="flex items-start gap-4 p-6 glass-panel rounded-lg hover:bg-white/10 transition-colors group"
                  >
                    <service.icon className="w-5 h-5 text-white/40 group-hover:text-white transition-colors mt-1" />
                    <span className="text-gray-300 group-hover:text-white transition-colors">{service.text}</span>
                  </motion.div>
                ))}
              </div>
            </motion.section>

            {/* PORTFOLIO LINK */}
            <motion.section 
              className="space-y-6"
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              variants={fadeIn}
            >
              <div className="flex items-center gap-4">
                <h2 className="text-xs tracking-[0.3em] font-bold text-white/40 uppercase">Портфолио</h2>
                <div className="h-px flex-1 bg-white/5" />
              </div>
              <a 
                href="https://t.me/obychnye_lyudi_by" 
                target="_blank" 
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 text-xl md:text-2xl text-white hover:text-gray-400 transition-colors underline underline-offset-8 decoration-white/20 hover:decoration-white/100"
              >
                t.me/obychnye_lyudi_by
                <ExternalLink className="w-5 h-5 opacity-40 group-hover:opacity-100 transition-opacity" />
              </a>
            </motion.section>

          </div>
        </div>

        {/* BOTTOM PANEL */}
        <motion.footer 
          className="mt-24 pt-12 border-t border-white/5"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            
            {/* CONTACTS */}
            <div className="space-y-6">
              <h2 className="text-xs tracking-[0.3em] font-bold text-white/40 uppercase">Связаться со мной</h2>
              <div className="flex flex-col gap-4">
                <a href="tel:+375295320907" className="flex items-center gap-4 text-gray-400 hover:text-white transition-colors group">
                  <div className="p-3 rounded-full bg-white/5 group-hover:bg-white/10 transition-colors">
                    <Phone className="w-5 h-5" />
                  </div>
                  <span className="text-lg">+375 (29) 532-09-07</span>
                </a>
                <a href="viber://chat?number=%2B375295320907" className="flex items-center gap-4 text-gray-400 hover:text-white transition-colors group">
                  <div className="p-3 rounded-full bg-white/5 group-hover:bg-white/10 transition-colors">
                    <MessageCircle className="w-5 h-5" />
                  </div>
                  <span className="text-lg">Viber</span>
                </a>
                <a href="https://t.me/dedbabai_5320907" className="flex items-center gap-4 text-gray-400 hover:text-white transition-colors group">
                  <div className="p-3 rounded-full bg-white/5 group-hover:bg-white/10 transition-colors">
                    <Send className="w-5 h-5" />
                  </div>
                  <span className="text-lg">Telegram</span>
                </a>
              </div>
            </div>

            {/* SUPPORT PROJECT */}
            <div className="space-y-6">
              <h2 className="text-xs tracking-[0.3em] font-bold text-white/40 uppercase">Помощь проекту</h2>
              <div className="space-y-4">
                <button 
                  onClick={() => setShowSupport(!showSupport)}
                  className="w-full md:w-auto px-8 py-4 bg-white text-black font-bold uppercase tracking-widest rounded-sm hover:bg-gray-200 transition-colors flex items-center justify-center gap-3 active:scale-95"
                >
                  <Heart className={`w-5 h-5 transition-transform duration-500 ${showSupport ? 'fill-red-500 text-red-500' : ''}`} />
                  {showSupport ? 'Закрыть' : 'Поддержать'}
                  <ChevronDown className={`w-4 h-4 transition-transform duration-500 ${showSupport ? 'rotate-180' : ''}`} />
                </button>
                
                <AnimatePresence>
                  {showSupport && (
                    <motion.div 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="p-8 glass-panel rounded-lg text-center space-y-2">
                        <p className="text-white/40 uppercase tracking-[0.2em] text-xs font-bold">Номер для перевода</p>
                        <p className="text-3xl md:text-4xl font-bold tracking-tighter text-white">+375 (29) 532-09-07</p>
                        <p className="text-sm text-gray-500 max-w-[250px] mx-auto pt-4">Спасибо за вашу поддержку и доверие к моему творчеству.</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

          </div>

          <div className="mt-24 pb-12 text-center">
            <span className="text-[10px] tracking-[0.5em] text-white/10 uppercase">
              &copy; {new Date().getFullYear()} Aleksandr V. Lyutsko • Все права защищены
            </span>
          </div>
        </motion.footer>

      </main>
    </div>
  );
}
