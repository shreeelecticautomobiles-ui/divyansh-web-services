
import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { BUSINESS_INFO, ROUTES } from '../constants';
import HeroMockup from '../components/HeroMockup';
import { useSEO } from '../components/SEO';
import { StickyStackingProjects } from '../components/motion/StickyStacking';

const Home: React.FC = () => {
  useSEO({
    title: "Divyansh Web Services | Websites for Local Businesses in Delhi",
    description: "Divyansh Web Services offers professional website design for local businesses in Delhi. Affordable websites for coaching centers, clinics, shops and showrooms. Call +91 93059 72687"
  });

  return (
    <div className="relative overflow-x-clip">
      {/* Global Blue Motion Video Background (Home Page Only) */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-75">
        <video 
          autoPlay 
          loop 
          muted 
          playsInline
          className="w-full h-full object-cover pointer-events-none"
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260508_064122_c4750c0e-7476-4b44-94a2-a85a65c63bf2.mp4" 
        />
      </div>

      {/* Vertical Guide Lines */}
      <div className="hidden md:block pointer-events-none fixed inset-y-0 left-1/2 -translate-x-[calc(50%+36rem)] w-px bg-white/10 z-[5]" />
      <div className="hidden md:block pointer-events-none fixed inset-y-0 left-1/2 translate-x-[calc(-50%+36rem)] w-px bg-white/10 z-[5]" />

      {/* Hero Section */}
      <section className="relative min-h-auto flex items-center justify-center px-4 md:px-6 pt-20 lg:pt-[30px] pb-[80px] overflow-x-hidden max-w-full">
        <div className="container mx-auto max-w-7xl relative z-10 animate-fade-up w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center w-full">
            {/* Left Column: Heading and CTAs */}
            <div className="lg:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-left justify-center py-4">
              <div 
                style={{
                  display: 'inline-block',
                  border: '1px solid rgba(255,255,255,0.3)',
                  borderRadius: '999px',
                  padding: '6px 16px',
                  fontSize: '11px',
                  letterSpacing: '2px',
                  color: 'white',
                  marginBottom: '24px',
                  textTransform: 'uppercase'
                }} 
                className="font-bold font-sans bg-neutral-950/40"
              >
                WEBSITES FOR LOCAL BUSINESSES IN DELHI
              </div>
              
              <h1 className="text-[clamp(1.8rem,7.5vw,4.5rem)] md:text-[80px] xl:text-[90px] font-black tracking-tighter leading-[0.9] md:leading-[0.82] mb-10 md:mb-14 text-white">
                GET MORE CUSTOMERS <br/>
                <span className="text-gradient">WITH A PROFESSIONAL WEBSITE.</span>
              </h1>
              
              <p className="text-zinc-300 text-lg md:text-2xl max-w-4xl lg:max-w-2xl mb-12 md:mb-16 font-medium leading-relaxed tracking-tight px-2 lg:px-0">
                I build professional websites for coaching institutes, clinics, and local businesses in Delhi. Fast delivery. Affordable price. Real results.
              </p>
              
              <div className="flex flex-col sm:flex-row justify-center lg:justify-start items-center gap-6 md:gap-10 w-full max-w-md md:max-w-none px-4 sm:px-0 lg:px-0">
                <a 
                  href={`https://wa.me/${BUSINESS_INFO.whatsapp}`}
                  className="w-full sm:w-auto px-8 md:px-14 py-4 md:py-7 bg-blue-600 text-white rounded-xl md:rounded-2xl font-black text-lg md:text-xl transition-all duration-500 hover:scale-105 glow-blue shadow-3xl shadow-blue-600/40 text-center"
                >
                  Start Your Project
                </a>
                <Link 
                  to={ROUTES.demos}
                  className="w-full sm:w-auto px-8 md:px-14 py-4 md:py-7 bg-white text-black rounded-xl md:rounded-2xl font-black text-lg md:text-xl transition-all duration-500 hover:scale-105 hover:bg-blue-600 hover:text-white group flex items-center justify-center gap-3 shadow-3xl shadow-white/10 text-center"
                >
                  See All Demos <span className="group-hover:translate-x-2 transition-transform">→</span>
                </Link>
              </div>
            </div>

            {/* Right Column: Hero Image Mockups */}
            <div className="lg:col-span-6 w-full flex items-center justify-center lg:self-center py-4">
              <HeroMockup />
            </div>
          </div>
        </div>
      </section>

      {/* Trust & Features Section */}
      <section className="py-20 md:py-48 px-4 md:px-6 bg-[#0e0e0e]/50 border-y border-white/5 relative max-w-full overflow-x-hidden">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-16 md:mb-32 px-2">
            <h2 className="text-[10px] md:text-[11px] font-black text-blue-500 uppercase tracking-[0.4em] md:tracking-[0.5em] mb-4 md:mb-6">The Competitive Edge</h2>
            <h3 className="text-[clamp(1.8rem,6vw,4rem)] md:text-7xl font-black tracking-tighter text-white leading-tight">Why Delhi businesses choose us.</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            <TrustCard 
              icon="⚡"
              title="Fast Delivery"
              desc="Most websites delivered within 3 to 7 days. No long waiting."
            />
            <TrustCard 
              icon="📱"
              title="Mobile Friendly"
              desc="Your website will look perfect on every phone, tablet, and computer."
            />
            <TrustCard 
              icon="💬"
              title="More WhatsApp Inquiries"
              desc="Every page has a WhatsApp button so customers can contact you directly."
            />
          </div>
        </div>
      </section>

      {/* The Process Section */}
      <section className="relative z-10 py-20 md:py-36 px-4 md:px-6 bg-[#06080d]/75 backdrop-blur-[2px] border-y border-white/10 overflow-hidden max-w-full">
        {/* Subtle dark radial vignette for guaranteed text readability over the motion video */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(5,8,15,0.45)_0%,rgba(5,8,15,0.85)_100%)]" />

        <div className="container mx-auto max-w-7xl relative z-10">
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-center">
            <div className="flex-1 text-center lg:text-left">
              <h2 className="text-xs md:text-sm font-black text-blue-400 uppercase tracking-[0.35em] mb-5 md:mb-6">
                The Workflow
              </h2>
              <h3 className="text-[clamp(2rem,6vw,4.25rem)] md:text-6xl xl:text-7xl font-black tracking-tight text-white leading-[1.05] mb-6 md:mb-8 text-balance drop-shadow-[0_4px_24px_rgba(0,0,0,0.8)]">
                From Idea to <br className="hidden lg:block" />
                Impact in <span className="text-blue-400">4 Steps.</span>
              </h3>
              <p className="text-zinc-200 text-lg md:text-xl font-medium leading-relaxed max-w-lg mb-8 md:mb-10 mx-auto lg:mx-0">
                I map out, design, and launch your customized business website, ensuring everything is handled while you focus on operations.
              </p>
              <Link
                to={ROUTES.pricing}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-blue-600/20 border border-blue-400/40 text-blue-300 font-bold text-sm uppercase tracking-wider hover:bg-blue-600 hover:text-white hover:border-blue-500 transition-all duration-200 whitespace-nowrap"
              >
                <span>See Pricing Details</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
            
            <div className="flex-1 grid grid-cols-1 gap-4 md:gap-5 w-full px-1 sm:px-0">
              <ProcessStep num="01" title="We Talk" desc="You tell me about your business, your services, and what you need." />
              <ProcessStep num="02" title="I Design" desc="I build your complete website with your content, photos, and branding." />
              <ProcessStep num="03" title="You Review" desc="I share a preview. You give feedback. I make changes." />
              <ProcessStep num="04" title="Goes Live" desc="Your website is published and ready to get you customers." />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects - Sticky Stacking Motion Cards Section */}
      <section id="projects" className="relative z-10 max-w-full overflow-x-clip">
        <StickyStackingProjects 
          title="FEATURED WORK"
          subtitle="Explore interactive client project decks delivered across Delhi"
          badge="Delhi Web Services Portfolio"
          showFilters={true}
        />
      </section>

      {/* Testimonials Section */}
      <section className="py-24 md:py-36 lg:py-48 px-4 md:px-6 bg-zinc-950/60 border-t border-white/5 relative max-w-full overflow-hidden">
        {/* Soft blue radial gradient & floating blurred background circles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/5 blur-[150px] rounded-full"></div>
          
          <motion.div 
            className="absolute w-[300px] h-[300px] bg-blue-500/5 rounded-full blur-[90px]"
            animate={{
              x: [0, 40, -20, 0],
              y: [0, -40, 30, 0],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            style={{ top: '15%', left: '10%' }}
          />
          <motion.div 
            className="absolute w-[350px] h-[350px] bg-cyan-500/5 rounded-full blur-[100px]"
            animate={{
              x: [0, -50, 40, 0],
              y: [0, 50, -30, 0],
            }}
            transition={{
              duration: 24,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            style={{ bottom: '20%', right: '15%' }}
          />
          {/* Tiny animated particles */}
          {Array.from({ length: 8 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-blue-400/25 rounded-full"
              style={{
                top: `${20 + i * 10}%`,
                left: `${15 + (i * 23) % 70}%`,
              }}
              animate={{
                y: [0, -25, 0],
                opacity: [0.15, 0.6, 0.15],
                scale: [0.8, 1.2, 0.8]
              }}
              transition={{
                duration: 6 + i * 1.5,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="container mx-auto max-w-7xl relative z-10"
        >
          <div className="text-center mb-16 md:mb-24 px-4">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white mb-4">
              Trusted by Local Businesses
            </h2>
            <p className="text-zinc-300 leading-relaxed font-medium text-base md:text-lg max-w-2xl mx-auto">
              Real feedback from businesses that trusted Divyansh Web Services with their online presence.
            </p>
          </div>
          
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12 w-full"
          >
            <TestimonialCard 
              name="Raj Sir"
              role="Founder - Raj Sir Delhi"
              quote="Divyansh created an impressive and professional website for our institute in Delhi. Very prompt service and excellent support throughout."
              logo="https://i.ibb.co/W4KGCBss/IMG-20260717-WA0011.jpg"
            />
            <TestimonialCard 
              name="Tara Sir"
              role="Founder - Tara Sir English Classes"
              quote="Our institute's website looks excellent on mobile and desktop. Students can easily view our courses and connect with us on WhatsApp."
              logo="https://i.ibb.co/9ks1hVSZ/IMG-20260724-WA0022.jpg"
            />
            <TestimonialCard 
              name="Shivek Pandita"
              role="Founder - Skill Mentor Academy"
              quote="Working with Divyansh was easy. He was responsive to feedback and delivered a clean, modern website that represents our institute well."
              logo="https://i.ibb.co/PsLRqwSB/Black-White-Minimalist-Simple-Monogram-Typography-Logo.png"
            />
            <TestimonialCard 
              name="Sumit"
              role="Founder, English Journey"
              quote="The website is simple, professional, and easy for our students to use. It clearly presents our courses and has made our online presence much stronger."
              logo="https://i.ibb.co/wZqWFYXH/images-3.jpg"
            />
            <TestimonialCard 
              name="Ram"
              role="Owner, CCT Computer Education"
              quote="I appreciated how quickly changes were made whenever I requested them. The final website exceeded my expectations."
              logo="https://i.ibb.co/4wgG6WkM/a.png"
            />
          </motion.div>
        </motion.div>
      </section>

      {/* Hero-like Final CTA */}
      <section className="py-20 md:py-56 px-4 md:px-6 relative max-w-full overflow-x-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[500px] bg-blue-600/10 blur-[200px] pointer-events-none"></div>
        <div className="container mx-auto max-w-5xl text-center relative z-10 animate-fade-up w-full">
          <h2 className="text-[clamp(1.8rem,7vw,4.5rem)] md:text-8xl font-black tracking-tighter mb-8 md:mb-14 leading-tight text-white px-2">
            Your Business Deserves <br/> <span className="text-blue-500">a Website That Works.</span>
          </h2>
          <p className="text-zinc-300 text-lg md:text-2xl mb-10 md:mb-16 max-w-3xl mx-auto font-medium px-4">
            Most local businesses in Delhi lose customers because they have no website or a bad one. I fix that — fast and affordable.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-6 md:gap-10 w-full max-w-md md:max-w-none mx-auto px-4 sm:px-0">
            <a 
              href={`tel:${BUSINESS_INFO.phone}`}
              className="w-full sm:w-auto px-6 md:px-16 py-4 md:py-8 bg-white text-black rounded-xl md:rounded-3xl font-black text-lg md:text-2xl hover:bg-blue-600 hover:text-white transition-all duration-500 hover:scale-105 shadow-4xl text-center"
            >
              Claim Your Free Consultation
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

const TrustCard = ({ icon, title, desc }: { icon: string, title: string, desc: string }) => (
  <div className="group p-6 md:p-14 bg-zinc-900/30 border border-white/5 rounded-3xl md:rounded-[48px] hover:border-blue-500/50 transition-all duration-700 hover:shadow-2xl hover:-translate-y-4">
    <div className="text-4xl md:text-5xl mb-6 md:mb-10 group-hover:scale-110 transition-transform inline-block">{icon}</div>
    <h3 className="text-2xl md:text-3xl font-black text-white mb-4 md:mb-6 tracking-tight">{title}</h3>
    <p className="text-zinc-300 text-base md:text-lg leading-relaxed font-medium">{desc}</p>
  </div>
);

const ProcessStep = ({ num, title, desc }: { num: string, title: string, desc: string }) => (
  <div className="flex gap-5 md:gap-7 items-start group p-5 md:p-6 rounded-2xl bg-zinc-950/85 backdrop-blur-md border border-white/15 hover:border-blue-400/60 hover:bg-zinc-900/90 transition-all duration-200 shadow-[0_8px_30px_rgba(0,0,0,0.5)]">
    <div className="text-xl md:text-2xl font-black text-blue-400 tabular-nums tracking-wider pt-0.5 shrink-0 min-w-[2.25rem] group-hover:text-blue-300 transition-colors">
      {num}
    </div>
    <div>
      <h4 className="text-xl md:text-2xl font-black text-white mb-1.5 tracking-tight group-hover:text-blue-300 transition-colors">
        {title}
      </h4>
      <p className="text-zinc-200 text-base md:text-lg font-medium leading-relaxed">
        {desc}
      </p>
    </div>
  </div>
);

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1
    }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.215, 0.61, 0.355, 1]
    }
  }
};

const TestimonialCard = ({ name, role, quote, logo, verified = true }: { name: string, role: string, quote: string, logo?: string, verified?: boolean }) => {
  const parts = role.split(/\s*[-–,]\s*/);
  const positionText = parts[0] || role;
  const companyText = parts[1] || "";

  return (
    <motion.div 
      variants={cardVariants}
      whileHover={{ 
        y: -8,
        borderColor: "rgba(59, 130, 246, 0.35)",
        boxShadow: "0 20px 40px rgba(59, 130, 246, 0.12)",
      }}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      className="p-8 md:p-10 lg:p-12 bg-zinc-950/40 backdrop-blur-md rounded-[24px] border border-white/[0.08] flex flex-col justify-between group overflow-hidden relative"
    >
      {/* Background Quote Mark with 10% opacity */}
      <div className="absolute right-8 top-10 text-blue-500/10 text-9xl font-serif leading-none pointer-events-none select-none">“</div>

      <div className="relative z-10">
        {/* 5-star rating */}
        <div className="flex gap-1 mb-4 text-amber-400">
          {Array.from({ length: 5 }).map((_, i) => (
            <span key={i} className="text-lg md:text-xl">★</span>
          ))}
        </div>

        {/* Verified Client Badge */}
        {verified && (
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-full mb-6 shadow-[0_0_15px_rgba(16,185,129,0.12)]">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-emerald-400 font-extrabold text-[9px] tracking-wider uppercase">🟢 Verified Client</span>
          </div>
        )}

        <p className="text-zinc-300 text-base md:text-lg leading-relaxed font-medium mb-8 relative z-10">
          "{quote}"
        </p>
      </div>
      
      {/* Divider */}
      <div className="w-full h-[1px] bg-white/[0.08] my-6 relative z-10"></div>

      {/* Client profile */}
      <div className="flex items-center gap-4 relative z-10">
        {logo && (
          <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 overflow-hidden flex items-center justify-center p-1.5 shrink-0 group-hover:border-blue-500/30 transition-all duration-350 ease-in-out">
            <img 
              src={logo} 
              alt={`${name} logo`} 
              className="max-w-full max-h-full object-contain rounded transition-transform duration-350 group-hover:scale-[1.05]" 
              referrerPolicy="no-referrer" 
            />
          </div>
        )}
        <div className="flex flex-col justify-center">
          <h4 className="text-white font-bold text-base md:text-lg tracking-tight leading-tight mb-1">{name}</h4>
          <div className="flex flex-col">
            <span className="text-zinc-400 font-bold text-[9px] md:text-[10px] uppercase tracking-widest leading-none">
              {positionText}
            </span>
            {companyText && (
              <span className="text-blue-400/85 font-bold text-[8px] md:text-[9px] uppercase tracking-wider mt-1.5 leading-none">
                {companyText}
              </span>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Home;
