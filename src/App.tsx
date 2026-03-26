/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { MessageCircle, Brain, Laptop, CheckCircle2, ChevronDown, MapPin, Calendar, Clock, IndianRupee, ExternalLink, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { CloudBackground } from './components/CloudBackground';

const springTransition = { type: "spring", stiffness: 300, damping: 20 };

const SectionReveal: React.FC<{ children: React.ReactNode; className?: string; id?: string }> = ({ children, className, id }) => (
  <motion.section
    id={id}
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.8, ease: "easeOut" }}
    className={className}
  >
    {children}
  </motion.section>
);

const PillBadge: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className }) => (
  <motion.div
    whileHover={{ scale: 1.05, rotate: 2 }}
    whileTap={{ scale: 0.95, rotate: -2 }}
    className={`px-4 py-2 rounded-full font-inter font-bold text-sm shadow-sm ${className}`}
  >
    {children}
  </motion.div>
);

const CourseCard: React.FC<{ image: string; title: string; desc: string; borderColor: string; delay: number }> = ({ image, title, desc, borderColor, delay }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.9 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    transition={{ delay, duration: 0.5 }}
    whileHover={{ y: -12 }}
    className="bg-white rounded-[2rem] shadow-xl border-b-8 relative overflow-hidden group min-w-[280px] sm:min-w-[320px] md:min-w-[380px] flex-shrink-0 flex flex-col h-full"
    style={{ borderBottomColor: borderColor }}
  >
    <div className="h-56 overflow-hidden relative">
      <img 
        src={image} 
        alt={title} 
        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
      <div className="absolute bottom-4 left-6">
        <div className="bg-white/20 backdrop-blur-md border border-white/30 rounded-full p-2 inline-block">
          <Sparkles className="text-white w-4 h-4" />
        </div>
      </div>
    </div>
    <div className="p-8 flex-grow flex flex-col">
      <h3 className="font-montserrat font-black text-2xl mb-4 text-dark-text leading-tight group-hover:text-sky-blue transition-colors">{title}</h3>
      <p className="font-inter text-dark-text/60 text-base leading-relaxed mb-6">{desc}</p>
      <div className="mt-auto flex items-center text-sky-blue font-bold text-sm uppercase tracking-widest group-hover:gap-3 gap-2 transition-all">
        Learn More <ChevronRight size={16} />
      </div>
    </div>
  </motion.div>
);

const SkillsCarousel: React.FC<{ courses: any[] }> = ({ courses }) => {
  const [width, setWidth] = useState(0);
  const carousel = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    if (carousel.current) {
      setWidth(carousel.current.scrollWidth - carousel.current.offsetWidth);
    }
    
    const handleResize = () => {
      if (carousel.current) {
        setWidth(carousel.current.scrollWidth - carousel.current.offsetWidth);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const target = e.target as HTMLDivElement;
    const progress = (target.scrollLeft / (target.scrollWidth - target.clientWidth)) * 100;
    setScrollProgress(progress);
  };

  const scroll = (direction: 'left' | 'right') => {
    if (carousel.current) {
      const scrollAmount = direction === 'left' ? -400 : 400;
      carousel.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <div className="relative group/carousel">
      {/* Navigation Buttons */}
      <div className="absolute top-1/2 -translate-y-1/2 -left-4 md:-left-8 z-20 hidden md:block">
        <motion.button
          whileHover={{ scale: 1.1, x: -5 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => scroll('left')}
          className="bg-white text-sky-blue p-4 rounded-full shadow-2xl border border-sky-blue/10 hover:bg-sky-blue hover:text-white transition-all"
        >
          <ChevronLeft size={32} strokeWidth={3} />
        </motion.button>
      </div>
      
      <div className="absolute top-1/2 -translate-y-1/2 -right-4 md:-right-8 z-20 hidden md:block">
        <motion.button
          whileHover={{ scale: 1.1, x: 5 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => scroll('right')}
          className="bg-white text-sky-blue p-4 rounded-full shadow-2xl border border-sky-blue/10 hover:bg-sky-blue hover:text-white transition-all"
        >
          <ChevronRight size={32} strokeWidth={3} />
        </motion.button>
      </div>

      {/* Carousel Container */}
      <motion.div 
        ref={carousel}
        onScroll={handleScroll}
        className="flex gap-8 overflow-x-auto no-scrollbar pb-16 pt-4 px-4 snap-x snap-mandatory"
        style={{ scrollBehavior: 'smooth' }}
      >
        {courses.map((course, i) => (
          <div key={i} className="snap-center">
            <CourseCard {...course} delay={i * 0.1} />
          </div>
        ))}
      </motion.div>

      {/* Progress Bar */}
      <div className="max-w-md mx-auto h-2 bg-sky-blue/10 rounded-full overflow-hidden relative">
        <motion.div 
          className="absolute top-0 left-0 h-full bg-sky-blue rounded-full"
          animate={{ width: `${scrollProgress}%` }}
          transition={{ type: "spring", stiffness: 100, damping: 20 }}
        />
      </div>
    </div>
  );
};

const ToolChip: React.FC<{ emoji: string; name: string; category: string; delay: number; special?: boolean }> = ({ emoji, name, category, delay, special }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.8 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    transition={{ delay, duration: 0.4 }}
    whileHover={{ scale: 1.05 }}
    className={`p-4 rounded-2xl flex items-center gap-3 shadow-sm border border-sky-blue/10 ${special ? 'bg-gradient-to-r from-accent-orange to-accent-red text-white' : 'bg-white'}`}
  >
    <span className="text-2xl">{emoji}</span>
    <div>
      <div className={`font-montserrat font-bold text-sm ${special ? 'text-white' : 'text-dark-text'}`}>{name}</div>
      {!special && <div className="font-inter text-[10px] uppercase tracking-wider font-bold text-dark-text/40">{category}</div>}
    </div>
  </motion.div>
);

const FAQItem: React.FC<{ question: string; answer: string; isOpen: boolean; onClick: () => void }> = ({ question, answer, isOpen, onClick }) => (
  <div className="border-b border-sky-blue/10 last:border-0">
    <button
      onClick={onClick}
      className="w-full py-6 flex justify-between items-center text-left group"
    >
      <span className="font-montserrat font-bold text-lg text-dark-text group-hover:text-sky-blue transition-colors">{question}</span>
      <motion.div
        animate={{ rotate: isOpen ? 180 : 0 }}
        transition={springTransition}
      >
        <ChevronDown className="text-sky-blue" />
      </motion.div>
    </button>
    <motion.div
      initial={false}
      animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className="overflow-hidden"
    >
      <p className="pb-6 font-inter text-dark-text/70 leading-relaxed">{answer}</p>
    </motion.div>
  </div>
);

const FloatingCloud: React.FC<{ x: string; y: string; delay: number; scale: number; opacity?: number }> = ({ x, y, delay, scale, opacity = 0.6 }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0 }}
    animate={{ 
      opacity: [opacity, opacity + 0.2, opacity],
      scale: [scale, scale * 1.05, scale],
      y: ["0px", "30px", "0px"],
      x: ["-50px", "50px", "-50px"]
    }}
    transition={{ 
      duration: 10 + Math.random() * 5, 
      repeat: Infinity, 
      delay,
      ease: "easeInOut" 
    }}
    className="absolute pointer-events-none z-0 select-none"
    style={{ left: x, top: y }}
  >
    <div className="cloud-shape w-32 h-10 opacity-80" />
  </motion.div>
);

export default function App() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const WHATSAPP_LINK = "https://wa.me/917999164191?text=Hi%20GYANIE%20AI!%20I'm%20interested%20in%20booking%20a%20seat%20for%20the%20AI%20Summer%20Bootcamp%20in%20Jabalpur.%20Please%20share%20more%20details.%0A%0AChild's%20Name%3A%20%0AAge%3A%20%0ABatch%3A%20";

  const courses = [
    { image: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=800&q=80", title: "Make Studies Easy with AI", desc: "Learn how to use AI for homework, research, and understanding complex topics faster.", borderColor: "#4FC3F7" },
    { image: "https://images.unsplash.com/photo-1676299081847-824916de030a?auto=format&fit=crop&w=800&q=80", title: "Learn to Use ChatGPT and Gemini", desc: "Master the world's most powerful AI assistants for writing, coding, and brainstorming.", borderColor: "#FFD600" },
    { image: "https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?auto=format&fit=crop&w=800&q=80", title: "Create Posters and Images with AI", desc: "Generate stunning artwork and professional posters just by typing text.", borderColor: "#43A047" },
    { image: "https://images.unsplash.com/photo-1492724441997-5dc865305da7?auto=format&fit=crop&w=800&q=80", title: "Generate Videos with AI", desc: "Create amazing videos and animations using AI tools without complex editing.", borderColor: "#FF6D00" },
    { image: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=800&q=80", title: "Create Your Own Music with AI", desc: "Compose original songs and background music for your projects with AI.", borderColor: "#9C27B0" },
    { image: "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=800&q=80", title: "Learn Design with AI Tools", desc: "Discover how AI can help you design logos, websites, and social media posts.", borderColor: "#E53935" },
    { image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80", title: "Give Commands with Prompt Writing", desc: "The secret skill of the future: Learn how to talk to AI to get exactly what you want.", borderColor: "#4FC3F7" },
    { image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80", title: "Build Live Projects & Get Certificate", desc: "Apply your skills to real-world projects and earn a valuable certificate.", borderColor: "#FFD600" },
    { image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=800&q=80", title: "Stay Safe & Smart in the AI World", desc: "Learn about AI ethics, safety, and how to spot AI-generated misinformation.", borderColor: "#43A047" },
  ];

  const tools = [
    { emoji: "💬", name: "ChatGPT", category: "AI Assistant" },
    { emoji: "♊", name: "Google Gemini", category: "AI Assistant" },
    { emoji: "🎨", name: "Canva AI", category: "Design" },
    { emoji: "🔥", name: "Adobe Firefly", category: "Image Gen" },
    { emoji: "🎥", name: "Kling AI", category: "Video Gen" },
    { emoji: "🎶", name: "Suno AI", category: "Music Gen" },
    { emoji: "🎙️", name: "ElevenLabs", category: "Voice AI" },
    { emoji: "📓", name: "NotebookLM", category: "Research" },
    { emoji: "📊", name: "Gamma AI", category: "Presentations" },
  ];

  const faqs = [
    { q: "What age group is this for?", a: "The bootcamp is designed for students aged 9 to 19 years, divided into appropriate age batches." },
    { q: "Does my child need coding knowledge?", a: "No coding knowledge is required! We focus on using AI tools that anyone can master." },
    { q: "What devices do students need?", a: "A laptop or a tablet with an internet connection is recommended for hands-on practice." },
    { q: "Where are classes held?", a: "Classes are held in Jabalpur. Exact location details will be shared upon registration." },
    { q: "Will my child get a certificate?", a: "Yes! Every student who completes the bootcamp will receive a GYANIE AI Certificate." },
    { q: "How many students per batch?", a: "We maintain a strict limit of 20 seats per batch to ensure personalized attention." },
    { q: "Is Rs 2,999 total or per month?", a: "Rs 2,999 is the total fee for the entire summer bootcamp program." },
    { q: "Can teachers and professionals join?", a: "Yes! We have a special Advanced Batch for professionals and teachers." },
  ];

  return (
    <div className="relative">
      <Navbar />
      <CloudBackground />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-gradient-to-b from-sky-blue-dark via-sky-blue to-sky-blue/80">
        {/* Decorative Background Clouds */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-white/20 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/10 w-96 h-96 bg-accent-yellow/20 rounded-full blur-3xl" />
          
          <FloatingCloud x="5%" y="15%" delay={0} scale={1.5} opacity={0.8} />
          <FloatingCloud x="80%" y="10%" delay={1} scale={2} opacity={0.6} />
          <FloatingCloud x="15%" y="40%" delay={2} scale={1.2} opacity={0.7} />
          <FloatingCloud x="75%" y="45%" delay={3} scale={1.8} opacity={0.5} />
          <FloatingCloud x="10%" y="70%" delay={4} scale={2.5} opacity={0.4} />
          <FloatingCloud x="85%" y="75%" delay={5} scale={1.4} opacity={0.6} />
        </div>

        <div className="max-w-7xl mx-auto px-4 text-center z-10 relative">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={springTransition}
            className="inline-flex items-center gap-2 bg-accent-yellow/90 backdrop-blur-sm text-dark-text px-6 py-2 rounded-full font-inter font-black text-sm mb-10 shadow-xl border border-white/20"
          >
            <span className="animate-pulse">🔥</span> Jabalpur's First AI Summer Bootcamp — 2025
          </motion.div>

          <div className="mb-10 relative">
            {/* Glow effect behind title */}
            <div className="absolute inset-0 bg-white/20 blur-3xl rounded-full scale-150 -z-10 opacity-50" />
            
            <div className="flex flex-col items-center gap-1 md:gap-3">
              <motion.h1 
                initial={{ y: 100, opacity: 0, rotateX: -45 }}
                animate={{ y: 0, opacity: 1, rotateX: 0 }}
                transition={{ ...springTransition, delay: 0.2 }}
                className="text-white text-5xl sm:text-7xl md:text-9xl font-black drop-shadow-[0_10px_10px_rgba(0,0,0,0.3)] tracking-tighter"
              >
                GYANIE
              </motion.h1>
              <div className="flex items-center justify-center gap-2 sm:gap-4 md:gap-8">
                <motion.span 
                  initial={{ x: -100, opacity: 0, scale: 0.5 }}
                  animate={{ x: 0, opacity: 1, scale: 1 }}
                  transition={{ ...springTransition, delay: 0.4 }}
                  className="text-accent-red text-6xl sm:text-8xl md:text-[11rem] font-black drop-shadow-[0_10px_10px_rgba(0,0,0,0.3)] leading-none"
                >
                  AI
                </motion.span>
                <motion.span 
                  initial={{ x: 100, opacity: 0, scale: 0.5 }}
                  animate={{ x: 0, opacity: 1, scale: 1 }}
                  transition={{ ...springTransition, delay: 0.6 }}
                  className="text-accent-yellow text-5xl sm:text-7xl md:text-9xl font-black drop-shadow-[0_10px_10px_rgba(0,0,0,0.3)] leading-none"
                >
                  SUMMER
                </motion.span>
              </div>
              <motion.h1 
                initial={{ y: -100, opacity: 0, rotateX: 45 }}
                animate={{ y: 0, opacity: 1, rotateX: 0 }}
                transition={{ ...springTransition, delay: 0.8 }}
                className="text-white text-5xl sm:text-7xl md:text-9xl font-black drop-shadow-[0_10px_10px_rgba(0,0,0,0.3)] tracking-tighter"
              >
                BOOTCAMP
              </motion.h1>
            </div>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2 }}
            className="text-white font-inter font-bold text-xl sm:text-2xl md:text-3xl mb-14 drop-shadow-md px-4"
          >
            Learn Today, <span className="text-accent-yellow">Lead Tomorrow!</span>
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-20"
          >
            <motion.a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.95 }}
              className="bg-accent-green text-white px-10 py-5 rounded-2xl font-inter font-black text-xl flex items-center gap-3 shadow-[0_10px_20px_rgba(67,160,71,0.4)] hover:shadow-[0_15px_30px_rgba(67,160,71,0.6)] transition-all"
            >
              <MessageCircle fill="white" /> Register on WhatsApp
            </motion.a>
            <motion.a
              href="#courses"
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-sky-blue px-10 py-5 rounded-2xl font-inter font-black text-xl shadow-[0_10px_20px_rgba(0,0,0,0.1)] hover:shadow-[0_15px_30px_rgba(0,0,0,0.2)] transition-all"
            >
              See What We Teach ↓
            </motion.a>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.6 }}
            className="flex flex-wrap justify-center gap-4"
          >
            {[
              { text: "🗓️ Starts 1st April", color: "bg-white/20" },
              { text: "👨‍👩‍👧 Age 9 to 19 Years", color: "bg-white/20" },
              { text: "🪑 Only 20 Seats", color: "bg-accent-red/40" },
              { text: "💰 Rs 2,999 Only", color: "bg-accent-green/40" },
              { text: "🎓 Certificate Provided", color: "bg-white/20" }
            ].map((item, i) => (
              <PillBadge key={i} className={`${item.color} text-white backdrop-blur-md border border-white/30 px-6 py-3`}>
                {item.text}
              </PillBadge>
            ))}
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50 flex flex-col items-center gap-2"
        >
          <span className="text-[10px] uppercase tracking-[0.3em] font-bold">Scroll</span>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1 h-8 bg-gradient-to-b from-white to-transparent rounded-full"
          />
        </motion.div>
      </section>

      {/* About Section */}
      <SectionReveal id="about" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-sky-blue text-4xl md:text-5xl font-extrabold mb-8 leading-tight">
              What is GYANIE AI Summer Bootcamp?
            </h2>
            <div className="space-y-6 text-dark-text/80 font-inter text-lg leading-relaxed">
              <p>
                GYANIE AI Summer Bootcamp is a specially crafted program for young minds to explore the fascinating world of Artificial Intelligence. In a world rapidly changing by technology, we believe every child should understand how AI works.
              </p>
              <p>
                Our mission is to bring high-quality AI coaching to Tier 2 cities like Jabalpur, ensuring that our students are not left behind in the global tech race. We focus on practical, hands-on learning using the latest tools.
              </p>
              <p>
                From making studies easier to creating digital art and music, we show students that AI is not just a complex subject, but a powerful tool for creativity and problem-solving.
              </p>
            </div>
          </div>
          <motion.div
            whileHover={{ rotate: -2, scale: 1.02 }}
            className="bg-sky-blue rounded-[2rem] p-12 text-white shadow-2xl relative overflow-hidden"
          >
            <div className="absolute -top-10 -right-10 text-9xl opacity-10">🧠</div>
            <div className="text-6xl mb-6">🧠</div>
            <h3 className="text-3xl font-black mb-4">Gyaan + Technology</h3>
            <p className="text-xl font-inter leading-relaxed opacity-90">
              The name GYANIE comes from the Hindi word "Gyaan" meaning knowledge. We combine traditional wisdom with modern AI technology to create a unique learning experience.
            </p>
          </motion.div>
        </div>
      </SectionReveal>

      {/* Courses Section */}
      <SectionReveal id="courses" className="py-32 bg-sky-blue/5 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 mb-20 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="inline-block bg-accent-yellow/20 text-accent-orange px-6 py-2 rounded-full font-inter font-bold text-sm uppercase tracking-widest mb-6"
          >
            Curriculum Highlights
          </motion.div>
          <h2 className="text-dark-text text-4xl sm:text-5xl md:text-7xl font-black mb-6 tracking-tighter">
            Master the <span className="text-sky-blue">Future</span>
          </h2>
          <p className="max-w-2xl mx-auto text-dark-text/60 font-inter text-lg">
            Our bootcamp covers everything from basic AI concepts to advanced project building. 
            Designed specifically for the curious minds of tomorrow.
          </p>
        </div>
        
        <div className="max-w-[1400px] mx-auto px-4">
          <SkillsCarousel courses={courses} />
        </div>
      </SectionReveal>

      {/* AI Tools Section */}
      <SectionReveal id="tools" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-dark-text text-4xl md:text-5xl font-black mb-16">
            20+ AI Tools — Hands On Practice!
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-12">
            {tools.map((tool, i) => (
              <ToolChip key={i} {...tool} delay={i * 0.05} />
            ))}
            <ToolChip emoji="✨" name="+ 15 More Tools & Apps" category="" delay={0.5} special />
          </div>
          <motion.div
            className="inline-block bg-accent-green text-white px-8 py-4 rounded-full font-inter font-bold text-xl shadow-lg animate-pulse-gentle"
          >
            ⭐ 20+ AI Tools — All Covered! ⭐
          </motion.div>
        </div>
      </SectionReveal>

      {/* Fees Section */}
      <SectionReveal id="fees" className="py-24 bg-gradient-to-br from-sky-blue to-sky-blue-dark">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Batch 1 */}
            <motion.div
              whileHover={{ y: -15 }}
              className="bg-white rounded-3xl p-10 shadow-2xl relative overflow-hidden"
            >
              <div className="text-sky-blue font-inter font-bold uppercase tracking-widest mb-2">Batch 1 — Kids</div>
              <h3 className="text-2xl font-black mb-6">GYANIE AI Summer Bootcamp</h3>
              <div className="text-5xl font-black text-accent-green mb-8">Rs 2,999</div>
              <ul className="space-y-4 mb-10">
                {["Age 9 to 15 Years", "9 AI Modules", "Hands-on Projects", "Certificate Included", "20 Seats Only"].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 font-inter font-semibold">
                    <CheckCircle2 className="text-accent-green" size={20} />
                    {item}
                  </li>
                ))}
              </ul>
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full bg-accent-green text-white py-4 rounded-xl font-inter font-bold text-center shadow-lg"
              >
                Register Now
              </a>
            </motion.div>

            {/* Batch 2 */}
            <motion.div
              whileHover={{ y: -15 }}
              className="bg-white rounded-3xl p-10 shadow-2xl relative border-4 border-accent-yellow"
            >
              <div className="absolute top-0 right-0 bg-accent-yellow text-dark-text px-6 py-2 font-inter font-black text-sm rounded-bl-2xl">
                ⭐ Most Popular
              </div>
              <div className="text-sky-blue font-inter font-bold uppercase tracking-widest mb-2">Batch 2 — Advanced</div>
              <h3 className="text-2xl font-black mb-6">AI Mastery for Pro</h3>
              <div className="text-5xl font-black text-accent-green mb-8">Rs 2,999</div>
              <ul className="space-y-4 mb-10">
                {["Class 10 to College", "Advanced Prompting", "AI for Productivity", "Certificate Included", "Teachers & Professionals"].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 font-inter font-semibold">
                    <CheckCircle2 className="text-accent-green" size={20} />
                    {item}
                  </li>
                ))}
              </ul>
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full bg-accent-green text-white py-4 rounded-xl font-inter font-bold text-center shadow-lg"
              >
                Register Now
              </a>
            </motion.div>
          </div>
        </div>
      </SectionReveal>

      {/* Trainer Section */}
      <SectionReveal id="trainer" className="py-24 bg-accent-green/10">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            whileHover={{ scale: 1.01 }}
            className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-xl border-2 border-accent-green flex flex-col md:flex-row gap-12 items-center max-w-5xl mx-auto"
          >
            <div className="w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden shadow-2xl border-4 border-white flex-shrink-0">
              <img 
                src="https://ais-dev-tu5poscmlsxxuozfp2gats-673035452301.asia-southeast1.run.app/darshika.creativpulse@gmail.com/darshika_jain.jpg" 
                alt="Darshika Jain" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <h3 className="text-sky-blue text-4xl font-black mb-2">Darshika Jain</h3>
              <div className="text-accent-orange font-inter font-bold text-lg mb-6">
                Computer Science Engineer · Website Designer · AI Mentor
              </div>
              <div className="space-y-4 text-dark-text/70 font-inter leading-relaxed mb-8">
                <p>
                  With a background in Computer Science Engineering and years of experience in website design, Darshika is passionate about making technology accessible to everyone.
                </p>
                <p>
                  She has mentored hundreds of students and professionals, helping them leverage AI to boost their creativity and productivity. Her mission is to empower the next generation of Jabalpur with future-ready skills.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {["CS Engineer", "Website Designer", "AI Mentor", "Jabalpur"].map((tag, i) => (
                  <span key={i} className="bg-sky-blue/10 text-sky-blue px-4 py-1.5 rounded-full font-inter font-bold text-sm">
                    {tag}
                  </span>
                ))}
                <a
                  href="https://designerdee.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-sky-blue text-white px-4 py-1.5 rounded-full font-inter font-bold text-sm flex items-center gap-1 hover:bg-sky-blue-dark transition-colors"
                >
                  designerdee.in <ExternalLink size={14} />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </SectionReveal>

      {/* FAQ Section */}
      <SectionReveal id="faq" className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-dark-text text-4xl font-black text-center mb-16">Frequently Asked Questions</h2>
          <div className="bg-sky-blue/5 rounded-3xl p-8">
            {faqs.map((faq, i) => (
              <FAQItem
                key={i}
                question={faq.q}
                answer={faq.a}
                isOpen={openFaq === i}
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
              />
            ))}
          </div>
        </div>
      </SectionReveal>

      {/* Contact Section */}
      <SectionReveal id="contact" className="py-24 bg-gradient-to-br from-accent-green via-accent-green to-[#1B5E20] text-white relative overflow-hidden">
        {/* Decorative Background Clouds */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <FloatingCloud x="-5%" y="10%" delay={0} scale={3} opacity={0.2} />
          <FloatingCloud x="70%" y="20%" delay={2} scale={2.5} opacity={0.15} />
          <FloatingCloud x="20%" y="60%" delay={4} scale={4} opacity={0.1} />
          <FloatingCloud x="80%" y="80%" delay={6} scale={3.5} opacity={0.2} />
        </div>

        <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-5xl md:text-6xl font-black mb-16 drop-shadow-lg">Register Today — Only 20 Seats!</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mb-16">
            {[
              { emoji: "📍", label: "Address", val: "Jabalpur, MP" },
              { emoji: "🗓️", label: "Starts On", val: "1st April 2025" },
              { emoji: "⏱️", label: "Duration", val: "Summer Bootcamp" },
              { emoji: "💰", label: "Total Fee", val: "₹2,999 Only" },
            ].map((item, i) => (
              <motion.div 
                key={i} 
                whileHover={{ y: -5 }}
                className="bg-white/20 backdrop-blur-xl p-8 rounded-[2rem] border border-white/30 shadow-xl flex flex-col items-center group"
              >
                <div className="relative mb-6">
                  {/* Small cloud behind emoji */}
                  <div className="cloud-shape w-20 h-8 opacity-40 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 scale-150" />
                  <div className="text-4xl relative z-10 group-hover:scale-110 transition-transform">{item.emoji}</div>
                </div>
                <div className="font-inter text-xs uppercase tracking-[0.2em] font-black text-white/70 mb-2">{item.label}</div>
                <div className="font-montserrat font-black text-xl">{item.val}</div>
              </motion.div>
            ))}
          </div>
          <motion.a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(0,0,0,0.2)" }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-3 bg-white text-accent-green px-12 py-6 rounded-full font-inter font-black text-2xl shadow-2xl transition-all"
          >
            <MessageCircle fill="currentColor" size={28} /> Register on WhatsApp — 7999164191
          </motion.a>
        </div>
      </SectionReveal>

      {/* Footer */}
      <footer className="py-16 bg-navy-dark text-white text-center">
        <div className="max-w-7xl mx-auto px-4">
          <div className="font-montserrat font-black text-3xl mb-6">
            <span className="text-sky-blue">GYANIE</span>
            <span className="text-accent-orange ml-1">AI</span>
          </div>
          <p className="font-inter opacity-60 mb-4">Jabalpur, Madhya Pradesh, India</p>
          <p className="font-inter font-bold mb-4">
            Trainer: <a href="https://designerdee.in" target="_blank" rel="noopener noreferrer" className="text-sky-blue hover:underline">Darshika Jain</a>
          </p>
          <p className="font-inter font-bold text-xl mb-8">📞 7999164191</p>
          <div className="pt-8 border-t border-white/10 opacity-40 text-sm">
            © Copyright 2025 GYANIE. All rights reserved.
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <motion.a
        href={WHATSAPP_LINK}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-8 right-8 z-50 bg-accent-green text-white p-4 rounded-full shadow-2xl flex items-center justify-center"
        style={{
          animation: "bob 3s ease-in-out infinite"
        }}
      >
        <MessageCircle size={32} fill="currentColor" />
        <style>{`
          @keyframes bob {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-10px); }
          }
        `}</style>
      </motion.a>
    </div>
  );
}
