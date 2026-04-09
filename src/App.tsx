import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, MapPin, Phone, Clock, MessageCircle, ChevronRight, Menu, X } from 'lucide-react';

class ErrorBoundary extends React.Component<{children: React.ReactNode}, {hasError: boolean, error: Error | null}> {
  constructor(props: {children: React.ReactNode}) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#050505] text-white flex flex-col items-center justify-center p-8">
          <h1 className="text-red-500 text-2xl mb-4">Something went wrong.</h1>
          <pre className="bg-black/50 p-4 rounded text-sm text-red-300 max-w-2xl overflow-auto">
            {this.state.error?.message}
          </pre>
        </div>
      );
    }
    return this.props.children;
  }
}

// Components
const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'glass-nav py-4' : 'bg-transparent py-6'}`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        <div className="flex flex-col">
          <span className="font-serif text-2xl md:text-3xl font-bold text-gradient-gold tracking-wider">CH JEWELLERY</span>
          <span className="text-[10px] md:text-xs text-gold-300 tracking-[0.2em] uppercase opacity-80">Chemmad</span>
        </div>
        
        <div className="hidden md:flex items-center space-x-8">
          {['Collections', 'Trust', 'Contact'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="text-sm uppercase tracking-widest text-white/80 hover:text-gold-400 transition-colors">
              {item}
            </a>
          ))}
          <button className="gold-border px-6 py-2 rounded-full text-sm uppercase tracking-widest hover:bg-gold-500/10 transition-colors shine-effect">
            Visit Store
          </button>
        </div>

        <button className="md:hidden text-white" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass-nav border-t border-gold-500/20"
          >
            <div className="flex flex-col px-6 py-4 space-y-4">
              {['Collections', 'Trust', 'Contact'].map((item) => (
                <a 
                  key={item} 
                  href={`#${item.toLowerCase()}`} 
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-sm uppercase tracking-widest text-white/80 hover:text-gold-400 py-2"
                >
                  {item}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

const Hero = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Parallax Zoom */}
      <motion.div
        initial={{ scale: 1.2 }}
        animate={{ scale: 1.05 }}
        transition={{ duration: 20, repeat: Infinity, repeatType: 'reverse', ease: 'linear' }}
        className="absolute inset-0 z-0"
      >
        <div className="absolute inset-0 bg-black/60 z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-[#050505]/80 z-10" />
        <img 
          src="https://images.unsplash.com/photo-1599643477877-530eb83abc8e?q=80&w=2000&auto=format&fit=crop" 
          alt="Luxury Bridal Jewellery" 
          className="w-full h-full object-cover"
        />
      </motion.div>

      <div className="relative z-20 max-w-5xl mx-auto px-6 text-center mt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          <h2 className="text-gold-400 text-sm md:text-base uppercase tracking-[0.3em] mb-6">Since 3 Generations</h2>
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-medium leading-tight mb-6">
            Chemmad’s Oldest & <br />
            <span className="text-gradient-gold italic">Most Trusted</span> Showroom
          </h1>
          <p className="text-white/70 text-lg md:text-xl max-w-2xl mx-auto font-light mb-12">
            Gold merchants for 3 generations with trust, purity, and timeless craftsmanship.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <a href="#collections" className="w-full sm:w-auto bg-gradient-gold text-black px-8 py-4 rounded-full text-sm uppercase tracking-widest font-semibold hover:shadow-[0_0_30px_rgba(212,175,55,0.4)] transition-all shine-effect">
              Explore Collection
            </a>
            <a href="#contact" className="w-full sm:w-auto gold-border text-white px-8 py-4 rounded-full text-sm uppercase tracking-widest hover:bg-gold-500/10 transition-all flex items-center justify-center gap-2">
              <Phone size={16} /> Call Now
            </a>
          </div>
        </motion.div>
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-gold-400/50"
            initial={{
              x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000),
              y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 1000),
              opacity: Math.random() * 0.5 + 0.2
            }}
            animate={{
              y: [null, Math.random() * -100 - 50],
              opacity: [null, 0]
            }}
            transition={{
              duration: Math.random() * 5 + 5,
              repeat: Infinity,
              ease: "linear"
            }}
          />
        ))}
      </div>
    </section>
  );
};

const TrustSection = () => {
  return (
    <section id="trust" className="py-24 relative z-20 bg-[#050505]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="glass-card p-8 rounded-3xl gold-glow relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-gold-500/10 blur-3xl rounded-full" />
            <h3 className="font-serif text-3xl mb-2">Google Rating</h3>
            <div className="flex items-center gap-4 mb-4">
              <span className="text-5xl font-light text-gradient-gold">4.6</span>
              <div className="flex flex-col">
                <div className="flex text-gold-400">
                  {[...Array(5)].map((_, i) => <Star key={i} size={16} fill={i < 4 ? "currentColor" : "none"} className={i === 4 ? "text-gold-400/50" : ""} />)}
                </div>
                <span className="text-sm text-white/60 mt-1">Based on 12+ Reviews</span>
              </div>
            </div>
            <p className="text-white/80 font-light">The most trusted destination for pure gold in Chemmad town.</p>
          </motion.div>

          <div className="lg:col-span-2 flex overflow-x-auto pb-8 -mb-8 hide-scrollbar gap-6 snap-x">
            {[
              { text: "Oldest and most trusted Jewellery showroom in Chemmad town. Highly recommended for bridal purchases.", author: "Local Guide" },
              { text: "Good service and excellent selection of traditional Kerala designs. Very satisfied.", author: "Customer" },
              { text: "Excellent collections and trustworthy people. Thanks for the great experience.", author: "Verified Buyer" }
            ].map((review, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: i * 0.2 }}
                className="min-w-[300px] md:min-w-[400px] glass-card p-8 rounded-3xl snap-center gold-glow-hover"
              >
                <div className="flex text-gold-400 mb-4">
                  {[...Array(5)].map((_, j) => <Star key={j} size={14} fill="currentColor" />)}
                </div>
                <p className="text-lg font-serif italic text-white/90 mb-6">"{review.text}"</p>
                <p className="text-sm text-gold-400 uppercase tracking-widest">{review.author}</p>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

const Collection = () => {
  const collections = [
    { title: "Gold Chains", image: "https://images.unsplash.com/photo-1622398925373-3f91b1e275f5?q=80&w=800&auto=format&fit=crop" },
    { title: "Bridal Sets", image: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcR9SqEQPzSjzvQW1Qc4p6PpGTcDz_XLRixs_qmDntNTJCK5i-Dd1wS_tY1c2PcNJnWYpCbB9er9WV7y7w6MQWin20qPKoanHA" },
    { title: "Kerala Traditional", image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=800&auto=format&fit=crop" },
    { title: "Bangles", image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcQyrL7biCPVLJriZGNPnI8qS7OI9P_Z9gruHsffZUAB_RGgi4MtTdFAdYKIwvFE76Ayp6chkmGrHZS6urHMYet2WXdHKIrlwvPdq4aVHsTaYX0hgiO6-NmTzw" },
    { title: "Diamond Rings", image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcRzLTScD2JKfv-DCqrzWe4ATSSitSgTZx_9y8l5cwP32_7w9dDwSgDeZKiyxh7d6wfyLD3TJae9n17gJLVRzsUlULD1pc4H" },
    { title: "Earrings", image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=800&auto=format&fit=crop" },
  ];

  return (
    <section id="collections" className="py-24 relative bg-[#050505]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-4xl md:text-5xl mb-4">Our <span className="text-gradient-gold italic">Collections</span></h2>
          <p className="text-white/60 tracking-widest uppercase text-sm">Timeless Craftsmanship</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {collections.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group relative aspect-[4/5] rounded-2xl overflow-hidden cursor-pointer gold-glow-hover"
            >
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-500 z-10" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent z-10" />
              
              <img 
                src={item.image} 
                alt={item.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 group-hover:rotate-1"
              />
              
              <div className="absolute bottom-0 left-0 right-0 p-8 z-20 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <h3 className="font-serif text-2xl mb-3">{item.title}</h3>
                <div className="w-0 h-[1px] bg-gold-400 group-hover:w-full transition-all duration-500 mb-4" />
                <span className="flex items-center text-xs uppercase tracking-widest text-gold-300 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                  Explore <ChevronRight size={14} className="ml-1" />
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Location = () => {
  return (
    <section id="contact" className="py-24 relative bg-[#050505] overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gold-500/5 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="max-w-5xl mx-auto px-6 md:px-12 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="glass-card p-8 md:p-12 rounded-[2.5rem] gold-glow"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h2 className="font-serif text-4xl mb-2">Visit Our <span className="text-gradient-gold italic">Showroom</span></h2>
              <p className="text-white/60 mb-10 font-light">Experience the finest collection of gold and diamond jewellery in person.</p>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full gold-border flex items-center justify-center flex-shrink-0 text-gold-400">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <h4 className="text-sm text-gold-400 uppercase tracking-widest mb-1">Address</h4>
                    <p className="text-white/90 font-light leading-relaxed">CH Jewellery<br />Main Road, Chemmad<br />Kerala 676306</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full gold-border flex items-center justify-center flex-shrink-0 text-gold-400">
                    <Clock size={18} />
                  </div>
                  <div>
                    <h4 className="text-sm text-gold-400 uppercase tracking-widest mb-1">Timings</h4>
                    <p className="text-white/90 font-light">Mon - Sat: 9:30 AM - 8:00 PM<br />Sunday: Closed</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full gold-border flex items-center justify-center flex-shrink-0 text-gold-400">
                    <Phone size={18} />
                  </div>
                  <div>
                    <h4 className="text-sm text-gold-400 uppercase tracking-widest mb-1">Contact</h4>
                    <p className="text-white/90 font-light">+91 98765 43210</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex flex-col justify-center space-y-4">
              <button className="w-full bg-gradient-gold text-black px-8 py-4 rounded-2xl text-sm uppercase tracking-widest font-semibold hover:shadow-[0_0_30px_rgba(212,175,55,0.4)] transition-all flex items-center justify-center gap-3 shine-effect">
                <MapPin size={18} /> Get Directions
              </button>
              <button className="w-full glass-card text-white px-8 py-4 rounded-2xl text-sm uppercase tracking-widest hover:bg-white/5 transition-all flex items-center justify-center gap-3 gold-border">
                <MessageCircle size={18} className="text-[#25D366]" /> WhatsApp Us
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-[#020202] py-12 border-t border-gold-500/10">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex flex-col items-center md:items-start">
          <span className="font-serif text-2xl font-bold text-gradient-gold tracking-wider mb-1">CH JEWELLERY</span>
          <span className="text-[10px] text-gold-300 tracking-[0.2em] uppercase opacity-80">Since 3 Generations</span>
        </div>
        
        <p className="text-white/40 text-sm font-light text-center">
          &copy; {new Date().getFullYear()} CH Jewellery Chemmad. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

const LoadingScreen = ({ onComplete }: { onComplete: () => void }) => {
  useEffect(() => {
    const timer = setTimeout(onComplete, 2500);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div 
      className="fixed inset-0 z-[100] bg-[#050505] flex items-center justify-center"
      exit={{ opacity: 0, transition: { duration: 0.8, ease: "easeInOut" } }}
    >
      <div className="relative flex flex-col items-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="w-24 h-24 rounded-full border border-gold-500/30 flex items-center justify-center relative mb-8"
        >
          <motion.div 
            className="absolute inset-0 rounded-full border-t border-gold-400"
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          />
          <span className="font-serif text-3xl text-gradient-gold">CH</span>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-gold-300 text-xs uppercase tracking-[0.4em]"
        >
          Chemmad
        </motion.div>
      </div>
    </motion.div>
  );
};

export default function App() {
  const [loading, setLoading] = useState(true);

  return (
    <ErrorBoundary>
      <div className="bg-[#050505] min-h-screen text-white selection:bg-gold-500/30 selection:text-gold-300">
        <AnimatePresence>
          {loading && <LoadingScreen onComplete={() => setLoading(false)} />}
        </AnimatePresence>
        
        {!loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <Navbar />
            <Hero />
            <TrustSection />
            <Collection />
            <Location />
            <Footer />
          </motion.div>
        )}
      </div>
    </ErrorBoundary>
  );
}
