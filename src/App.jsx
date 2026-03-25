import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Users, 
  MessageCircle, 
  TrendingUp, 
  Lightbulb, 
  Heart, 
  PartyPopper,
  ChevronDown,
  ArrowRight,
  Target
} from 'lucide-react';
import MoneyAnimation from './components/MoneyAnimation';
import CandleBackground from './components/CandleBackground';
import FloatingImagesBackground from './components/FloatingImagesBackground';

const App = () => {
  const [showSurprise, setShowSurprise] = useState(false);
  const [surpriseCount, setSurpriseCount] = useState(0);
  const surpriseTimeoutRef = useRef(null);
  const audioRef = useRef(null);

  const handleSurprise = () => {
    // Play song
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch(e => console.log("Audio play failed:", e));
    }

    if (surpriseTimeoutRef.current) {
      clearTimeout(surpriseTimeoutRef.current);
    }
    setSurpriseCount(prev => prev + 1);
    setShowSurprise(true);
    // Auto-hide after 8 seconds
    surpriseTimeoutRef.current = setTimeout(() => {
      setShowSurprise(false);
    }, 8000);
  };

  const tickerItems = [
    "HAPPY BIRTHDAY SIR! 🚀",
    "BULLISH ON YOUR LEADERSHIP +100% 📈",
    "MARKET LEADER SINCE DAY 1 💎",
    "STRATEGIC VISIONARY @ BROKING CHAMP 🏆",
    "CONTINUED SUCCESS & GOOD HEALTH 🥂",
    "PORTFOLIO OF EXCELLENCE GROWING DAILY 🌟",
  ];

  return (
    <div className="relative min-h-screen bg-[#0a192f] selection:bg-emerald-500/30 font-['Outfit',sans-serif]">
      <audio ref={audioRef} src="/Happy-birthday.mp3" />
      <FloatingImagesBackground />
      {/* Ticker Tape */}
      <div className="fixed top-0 left-0 right-0 z-[60] py-2 bg-emerald-600/10 border-b border-emerald-500/20 backdrop-blur-sm overflow-hidden pointer-events-none">
        <div className="flex animate-ticker whitespace-nowrap gap-12 text-emerald-400 text-xs font-bold tracking-[0.2em]">
          {[...tickerItems, ...tickerItems].map((item, i) => (
            <span key={i} className="flex items-center gap-2">
              <TrendingUp className="w-3 h-3" /> {item}
            </span>
          ))}
        </div>
      </div>


      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 md:pt-32 candlestick-pattern">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.05),transparent_70%)]" />
        
        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="p-8 md:p-12 rounded-3xl bg-[#0a192f]/40 backdrop-blur-[2px] border border-white/5"
          >
            <span className="inline-block px-4 py-1.5 mb-6 rounded-md bg-emerald-500/10 border border-emerald-500/20 text-xs font-bold tracking-[0.3em] text-emerald-400 uppercase">
              Market Leader & Mentor
            </span>
            
            {/* New Hero Image */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="relative w-48 h-64 md:w-64 md:h-80 mx-auto mb-10 group"
            >
              <div className="absolute inset-0 bg-emerald-500/20 rounded-2xl blur-2xl group-hover:bg-emerald-500/30 transition-all duration-500" />
              <img 
                src="/hero_image.jpg" 
                alt="Birthday Celebrant" 
                className="relative w-full h-full object-cover rounded-2xl border-2 border-emerald-500/30 shadow-2xl transition-transform duration-500 group-hover:scale-[1.02]"
              />
              <div className="absolute -bottom-4 -right-4 w-12 h-12 bg-emerald-500 rounded-full flex items-center justify-center shadow-lg transform rotate-12 group-hover:rotate-0 transition-transform duration-500">
                <Heart className="text-[#0a192f] w-6 h-6 fill-[#0a192f]" />
              </div>
            </motion.div>
            <h1 className="text-5xl md:text-7xl lg:text-9xl font-black mb-8 leading-tight tracking-tighter">
              <span className="text-shadow-custom">BULLISH ON</span> <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-emerald-500 to-emerald-600">
                EXCELLENCE.
              </span>
            </h1>
            <p className="max-w-2xl mx-auto text-lg md:text-xl text-slate-300 mb-10 leading-relaxed font-light text-shadow-custom">
              Happy Birthday, <span className="text-white font-semibold tracking-wide">Sir!</span> To a leader who navigates the volatile markets of life with wisdom and a mentor who brokers success for everyone on the team.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <button 
                onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
                className="px-8 py-4 rounded-lg bg-white text-[#0a192f] font-black hover:bg-emerald-500 hover:text-white transition-all duration-300 flex items-center gap-2 group shadow-xl"
              >
                The Bullish Mentality <ChevronDown className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
              </button>
            </div>
          </motion.div>
        </div>

        {/* Red & Green Candlestick Background */}
        <CandleBackground />
      </section>

      {/* The Connector Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="mb-20">
            <h2 className="text-3xl md:text-5xl font-black mb-4 flex items-center gap-4">
              The Strategic Connector <Target className="text-emerald-500" />
            </h2>
            <div className="w-24 h-1 bg-emerald-500 mb-6" />
            <p className="text-slate-400 max-w-2xl">Building high-value connections, fostering community trust, and ensuring every 'stakeholder' in this team feel valued.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Direct Connection", desc: "You maintain a direct circuit with every associate, bypassing hierarchy for authentic support.", icon: MessageCircle },
              { title: "Portfolio of People", desc: "We are not just 'staff'; we are your most valuable asset. Thank you for investing in us.", icon: Users },
              { title: "Trusted Advice", desc: "Creating a culture where advice is transparent and mentorship is the primary currency.", icon: Heart }
            ].map((item, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10, rotate: 1 }}
                className="glass-card p-10 flex flex-col items-start bullish-gradient group"
              >
                <div className="w-14 h-14 rounded-xl bg-emerald-500/20 flex items-center justify-center mb-8 group-hover:bg-emerald-500 transition-all duration-500">
                  <item.icon className="w-7 h-7 text-emerald-400 group-hover:text-[#0a192f]" />
                </div>
                <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
                <p className="text-slate-400 leading-relaxed font-light">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* The Truth Teller Section */}
      <section className="py-24 bg-[#0d2138]/50 border-y border-white/5 candlestick-pattern">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="relative">
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-emerald-500/10 blur-[100px]" />
              <h2 className="text-3xl md:text-5xl font-black mb-8 leading-tight">Master of <br /> Balanced Advice</h2>
              <p className="text-slate-400 text-lg mb-10 leading-relaxed font-light">
                In a market of fluff, you are the Truth Teller. We value your honest technical analysis—the insights into our performance pros and cons that ensure our 'growth chart' is always trending up.
              </p>
              
              <div className="mb-12">
                <h3 className="text-xl font-black text-white uppercase tracking-tighter">Team Performance</h3>
                <p className="text-xs text-emerald-400 font-bold tracking-widest uppercase">Real-Time Growth & Strategic Impact</p>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                {[
                  { label: "Transparent Feedback", value: "Real-time, actionable insights for growth." },
                  { label: "Bullish Guidance", desc: "Pushing us past resistance levels to reach new highs." }
                ].map((item, i) => (
                  <div key={i} className="flex gap-6 items-center p-6 glass-card border-none bg-emerald-500/5">
                    <div className="w-2 h-12 bg-emerald-500 rounded-full" />
                    <div>
                      <h4 className="font-bold text-emerald-400">{item.label}</h4>
                      <p className="text-sm text-slate-500">{item.value || item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Leader who Learns Section */}
      <section className="py-24 relative">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl">
            <h2 className="text-3xl md:text-5xl font-black mb-6 flex items-center gap-4">
              Adaptive Mindset <Lightbulb className="text-emerald-500" />
            </h2>
            <p className="text-slate-400 text-lg font-light leading-relaxed">
              In a rapidly evolving market, you never stop learning. Your readiness to embrace new technologies, algorithms, and broking strategies sets the benchmark for our future. You've consistently evolved through market changes, redefining advisory and building the next generation of market leaders.
            </p>
          </div>
        </div>
      </section>

      {/* Final Wish Section */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.1),transparent_70%)]" />
        <div className="container mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <div className="w-24 h-24 bg-emerald-500/10 border border-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-10 shadow-[0_0_50px_rgba(16,185,129,0.2)]">
              <PartyPopper className="w-10 h-10 text-emerald-500" />
            </div>
            <h2 className="text-4xl md:text-7xl lg:text-8xl font-black mb-8 tracking-tighter">
              Happy Birthday, <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-emerald-600">Sir!</span>
            </h2>
            <p className="text-xl md:text-2xl text-slate-400 max-w-2xl mx-auto mb-16 font-light">
              I wish you continued success, good health, and a very Happy Birthday! <span className="text-white font-bold tracking-wider">Your support means the level up to me.</span>
            </p>
            
            <button
              onClick={handleSurprise}
              className="group relative px-8 py-4 md:px-12 md:py-6 bg-emerald-500 text-[#0a192f] font-black text-xl md:text-2xl rounded-full hover:bg-emerald-400 transition-all duration-300 shadow-[0_0_30px_rgba(16,185,129,0.4)] hover:shadow-[0_0_50px_rgba(16,185,129,0.6)] flex items-center gap-4 mx-auto"
            >
              TRIGGER BIRTHDAY SURPRISE 🎊
              <TrendingUp className="w-6 h-6" />
            </button>
          </motion.div>
        </div>
      </section>

      <footer className="py-12 border-t border-white/5 text-center relative z-10">
         <div className="flex justify-center gap-2 mb-4 opacity-30">
            <div className="w-1 h-4 bg-emerald-500" />
            <div className="w-1 h-6 bg-emerald-500" />
            <div className="w-1 h-3 bg-emerald-500" />
            <div className="w-1 h-5 bg-emerald-500" />
         </div>
        <p className="text-[#64748b] text-xs font-bold tracking-[0.4em] uppercase">Built with Professional Appreciation by the Team</p>
      </footer>

      {/* Money & Coin Animation Portal */}
      <AnimatePresence>
        {showSurprise && (
          <MoneyAnimation 
            key={surpriseCount}
            onClose={() => setShowSurprise(false)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;
