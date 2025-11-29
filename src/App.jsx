import React, { useState, useEffect } from 'react';
import { MessageCircle, Check, Star, BookOpen, Clock, Award, ChevronDown, ArrowRight, Menu, X } from 'lucide-react';

const App = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Handle Scroll Effect for Navbar
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // WhatsApp Link Handler
  const openWhatsApp = () => {
    // Corrected Kuwait number 
    window.open('https://wa.me/96599228717?text=Hi,%20I%20am%20interested%20in%20your%20English%20tutoring%20services.', '_blank');
  };

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-blue-500 selection:text-white overflow-x-hidden relative">
      {/* Background Mesh Gradients - iOS Vibe */}
      <div className="fixed inset-0 z-0">
        {/* These static blurred circles create the depth and color mix effect */}
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-600/40 rounded-full blur-[120px] mix-blend-screen opacity-70"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-purple-600/30 rounded-full blur-[120px] mix-blend-screen opacity-70"></div>
        <div className="absolute top-[40%] left-[30%] w-[400px] h-[400px] bg-indigo-600/20 rounded-full blur-[100px] mix-blend-screen opacity-70"></div>
      </div>

      {/* Navigation */}
      <nav 
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          scrolled || mobileMenuOpen ? 'bg-black/60 backdrop-blur-xl border-b border-white/10' : 'bg-transparent'
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="text-2xl font-bold tracking-tight bg-gradient-to-r from-blue-200 to-white bg-clip-text text-transparent cursor-pointer" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
            The English Tutor
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            <button onClick={() => scrollToSection('methodology')} className="text-sm font-medium text-gray-300 hover:text-white transition-colors">Methodology</button>
            <button onClick={() => scrollToSection('services')} className="text-sm font-medium text-gray-300 hover:text-white transition-colors">Packages</button>
            <button onClick={() => scrollToSection('reviews')} className="text-sm font-medium text-gray-300 hover:text-white transition-colors">Results</button>
            <button 
              onClick={openWhatsApp}
              className="bg-white/10 hover:bg-white/20 border border-white/20 text-white px-5 py-2.5 rounded-full text-sm font-semibold transition-all backdrop-blur-md flex items-center gap-2 group"
            >
              <MessageCircle size={16} />
              <span>Book Session</span>
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden">
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-white p-2">
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-20 left-0 w-full bg-black/90 backdrop-blur-2xl border-b border-white/10 p-6 flex flex-col space-y-6">
            <button onClick={() => scrollToSection('methodology')} className="text-lg font-medium text-gray-200">Methodology</button>
            <button onClick={() => scrollToSection('services')} className="text-lg font-medium text-gray-200">Packages</button>
            <button onClick={() => scrollToSection('reviews')} className="text-lg font-medium text-gray-200">Results</button>
            <button 
              onClick={openWhatsApp}
              className="bg-green-600/80 text-white px-6 py-4 rounded-2xl text-lg font-semibold flex items-center justify-center gap-3 w-full"
            >
              <MessageCircle size={20} />
              Book via WhatsApp
            </button>
          </div>
        )}
      </nav>

      {/* Main Content Container */}
      <div className="relative z-10 pt-32 pb-20 px-6 max-w-6xl mx-auto space-y-32">
        
        {/* Hero Section */}
        <header className="text-center space-y-8 py-10 md:py-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md text-sm text-blue-200 mb-4">
            <Star size={14} className="fill-blue-200" />
            <span>Kuwait's Premium English Coaching</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.1]">
            Master English with <br />
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-white bg-clip-text text-transparent">Confidence & Class</span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Elevate your communication skills. Specialized tutoring for IELTS, Business English, and academic excellence. 
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <button 
              onClick={openWhatsApp}
              className="w-full sm:w-auto px-8 py-4 bg-white text-black rounded-full font-bold text-lg hover:scale-105 transition-transform duration-200 flex items-center justify-center gap-2 shadow-[0_0_40px_-10px_rgba(255,255,255,0.3)]"
            >
              Start Now
              <ArrowRight size={20} />
            </button>
            <button 
              onClick={() => scrollToSection('services')}
              className="w-full sm:w-auto px-8 py-4 bg-white/5 border border-white/10 hover:bg-white/10 rounded-full font-bold text-lg backdrop-blur-md transition-all text-white"
            >
              View Packages
            </button>
          </div>
        </header>

        {/* Methodology / Why Us */}
        <section id="methodology" className="grid md:grid-cols-3 gap-6">
          <GlassCard 
            icon={<Award className="text-blue-400" size={32} />}
            title="Premium Standard"
            desc="Tailored specifically for ambitious professionals and students in Kuwait who value time and quality."
          />
          <GlassCard 
            icon={<Clock className="text-purple-400" size={32} />}
            title="Flexible Scheduling"
            desc="Late evening and weekend slots available to fit your busy lifestyle. Online or In-person."
          />
          <GlassCard 
            icon={<BookOpen className="text-indigo-400" size={32} />}
            title="Proven Results"
            desc="Focused purely on outcome. Whether it's Band 8.0+ or closing a business deal in English."
          />
        </section>

        {/* Services / Pricing */}
        <section id="services" className="space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold">Curated Packages</h2>
            <p className="text-gray-400">Choose the path that fits your goals.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Package 1 */}
            <PricingCard 
              title="IELTS Intensive"
              price="KD 120"
              period="/ month"
              features={['8 One-on-One Sessions', 'Band 8.0+ Strategy', 'Writing Corrections', 'Mock Tests included']}
              onBook={openWhatsApp}
            />
            
            {/* Package 2 - Featured */}
            <PricingCard 
              title="Business Elite"
              price="KD 150"
              period="/ month"
              highlight={true}
              features={['For Executives & Managers', 'Presentation Skills', 'Email & Report Writing', 'Negotiation Vocabulary']}
              onBook={openWhatsApp}
            />

            {/* Package 3 */}
            <PricingCard 
              title="Conversational"
              price="KD 100"
              period="/ month"
              features={['Fluency Focus', 'Accent Reduction', 'Cultural Nuances', 'Relaxed Environment']}
              onBook={openWhatsApp}
            />
          </div>
        </section>

        {/* Minimal Social Proof */}
        <section id="reviews" className="bg-white/5 border border-white/10 rounded-3xl p-8 md:p-12 backdrop-blur-lg">
          <div className="flex flex-col md:flex-row items-center gap-8 md:gap-16">
            <div className="flex-1 space-y-6 text-center md:text-left">
              <h3 className="text-3xl font-bold">Success Stories</h3>
              <p className="text-gray-400">Join hundreds of students in Kuwait who have transformed their careers and academics.</p>
              <div className="flex items-center justify-center md:justify-start gap-1">
                {[1,2,3,4,5].map(i => <Star key={i} size={20} className="fill-yellow-400 text-yellow-400" />)}
                <span className="ml-3 text-lg font-semibold">5.0 Rating</span>
              </div>
            </div>
            <div className="flex-1 bg-black/20 rounded-2xl p-6 border border-white/5 italic text-gray-300 text-lg leading-relaxed">
              "I needed an IELTS score of 7.5 for my masters. With just one month of coaching, I achieved an 8.0. The strategy is completely different from normal centers."
              <div className="mt-4 not-italic font-bold text-white">— Sarah A., Kuwait City</div>
            </div>
          </div>
        </section>

        {/* FAQ - Quick Answers */}
        <section className="max-w-3xl mx-auto space-y-8">
          <h2 className="text-3xl font-bold text-center">Common Questions</h2>
          <div className="space-y-4">
            <FAQItem question="Do you offer trial sessions?" answer="Yes, we offer a complimentary 15-minute consultation call via Zoom or WhatsApp to assess your level." />
            <FAQItem question="Are classes online or in-person?" answer="We specialize in high-quality online coaching via Zoom, but in-person VIP arrangements can be made in Kuwait." />
            <FAQItem question="How do I pay?" answer="Payment is simple and secure via K-Net payment links sent directly to your WhatsApp." />
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-white/10 pt-10 pb-6 text-center text-gray-500 text-sm">
          <p>© {new Date().getFullYear()} The English Tutor - Kuwait. All rights reserved.</p>
          <div className="mt-4 flex justify-center gap-6">
            <button onClick={openWhatsApp} className="hover:text-white transition-colors">WhatsApp</button>
            <button onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})} className="hover:text-white transition-colors">Back to Top</button>
          </div>
        </footer>

      </div>

      {/* Floating Action Button (Mobile Only) */}
      <div className="fixed bottom-6 right-6 md:hidden z-40">
        <button 
          onClick={openWhatsApp}
          className="bg-green-500 text-white p-4 rounded-full shadow-lg shadow-green-500/30 hover:scale-110 transition-transform"
        >
          <MessageCircle size={28} />
        </button>
      </div>
    </div>
  );
};

// Reusable Components

const GlassCard = ({ icon, title, desc }) => (
  <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-8 hover:bg-white/10 transition-all duration-300 group">
    <div className="mb-6 p-4 bg-white/5 rounded-2xl w-fit group-hover:scale-110 transition-transform duration-300 border border-white/5">
      {icon}
    </div>
    <h3 className="text-xl font-bold mb-3 text-white">{title}</h3>
    <p className="text-gray-400 leading-relaxed">{desc}</p>
  </div>
);

const PricingCard = ({ title, price, period, features, highlight = false, onBook }) => {
    // Moved dynamic class construction logic out of the component's JSX for maximum stability
    const baseClasses = "relative rounded-3xl p-8 flex flex-col h-full backdrop-blur-xl transition-transform hover:-translate-y-2 duration-300";
    
    // Explicitly define conditional styles based on highlight status
    const cardStyles = highlight
        ? 'bg-white/10 border border-blue-400/50 shadow-[0_0_40px_-10px_rgba(59,130,246,0.2)]'
        : 'bg-white/5 border border-white/10';

    const buttonStyles = highlight
        ? 'bg-white text-black hover:bg-gray-100'
        : 'bg-white/10 text-white hover:bg-white/20 border border-white/10';


    return (
      <div className={`${baseClasses} ${cardStyles}`}>
        {highlight && (
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-blue-500 text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-lg">
            Most Popular
          </div>
        )}
        <h3 className="2xl font-bold mb-2">{title}</h3>
        <div className="flex items-baseline gap-1 mb-8">
          <span className="text-4xl font-bold text-white">{price}</span>
          <span className="text-gray-400 text-sm">{period}</span>
        </div>
        <ul className="space-y-4 mb-8 flex-1">
          {features.map((feat, i) => (
            <li key={i} className="flex items-start gap-3 text-gray-300 text-sm">
              <Check size={16} className="text-blue-400 mt-0.5 shrink-0" />
              <span>{feat}</span>
            </li>
          ))}
        </ul>
        <button 
          onClick={onBook}
          className={`w-full py-4 rounded-2xl font-bold text-sm transition-all flex items-center justify-center gap-2 ${buttonStyles}`}
        >
          Book via WhatsApp <ArrowRight size={16} />
        </button>
      </div>
    );
};

const FAQItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);
  
  // Explicitly define dynamic styles based on state
  const iconRotation = isOpen ? 'rotate-180' : 'rotate-0';
  const contentVisibility = isOpen ? 'max-h-96 pb-6 opacity-100' : 'max-h-0 opacity-0';

  return (
    <div 
      onClick={() => setIsOpen(!isOpen)} 
      className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden cursor-pointer transition-colors hover:bg-white/10"
    >
      <div className="p-6 flex items-center justify-between">
        <h4 className="font-semibold text-lg pr-4">{question}</h4>
        <ChevronDown 
          className={`text-gray-400 transition-transform duration-300 ${iconRotation}`} 
        />
      </div>
      <div className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${contentVisibility}`}>
        <p className="text-gray-400">{answer}</p>
      </div>
    </div>
  );
};

export default App;
