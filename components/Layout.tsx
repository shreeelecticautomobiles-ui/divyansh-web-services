import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { BUSINESS_INFO, ROUTES } from '../constants';
import { useInquiryModal } from './ProjectInquiryModal';

interface LayoutProps {
  children: React.ReactNode;
}

let scrollPosition = 0;

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showEnquiryPill, setShowEnquiryPill] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { isOpen: isInquiryOpen, openInquiryModal } = useInquiryModal();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setShowEnquiryPill(true);
    }, 10000);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, [location.pathname, location.search]);

  const openMenu = () => {
    scrollPosition = window.pageYOffset || document.documentElement.scrollTop;
    document.body.style.overflow = 'hidden';
    document.body.style.top = `-${scrollPosition}px`;
    document.body.style.position = 'fixed';
    document.body.style.width = '100%';
    setIsMenuOpen(true);
  };

  const closeMenu = () => {
    document.body.style.position = '';
    document.body.style.overflow = '';
    document.body.style.top = '';
    document.body.style.width = '';
    window.scrollTo(0, scrollPosition);
    setIsMenuOpen(false);
  };

  useEffect(() => {
    return () => {
      document.body.style.position = '';
      document.body.style.overflow = '';
      document.body.style.top = '';
      document.body.style.width = '';
    };
  }, []);

  const navLinks = [
    { name: 'Home', path: ROUTES.home },
    { name: 'Work', path: ROUTES.demos },
    { name: 'Services', path: ROUTES.services },
    { name: 'About', path: ROUTES.about },
    { name: 'Contact', path: ROUTES.contact },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="flex flex-col min-h-screen bg-dot-grid text-[#111111]">
      <header
        className={`fixed top-0 left-0 right-0 transition-all duration-300 flex items-center border-b-2 border-[#111111] ${
          scrolled
            ? 'bg-[#FAF6F0]/95 backdrop-blur-md shadow-[0_4px_0px_rgba(17,17,17,0.08)]'
            : 'bg-[#FAF6F0]'
        }`}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          zIndex: 1000,
          height: '72px',
        }}
      >
        <div className="container mx-auto px-5 sm:px-6 max-w-7xl flex justify-between items-center gap-4">
          <Link
            to="/"
            className="group flex items-center gap-3 shrink-0"
            onClick={(e) => {
              if (isMenuOpen) {
                e.preventDefault();
                closeMenu();
                navigate('/');
                window.scrollTo(0, 0);
              }
            }}
          >
            <span className="w-10 h-10 rounded-lg border-2 border-[#111111] bg-[#FF4D00] overflow-hidden flex items-center justify-center shrink-0 shadow-[2px_2px_0px_#111111] transition-transform duration-200 group-hover:-translate-y-0.5">
              <img
                src="https://i.ibb.co/8FH7y5P/Bold-Orange-DW-App-Icon.png"
                alt="Divyansh Web Services logo"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </span>
            <span className="font-display text-sm sm:text-base md:text-[17px] tracking-tight text-[#111111] group-hover:text-[#FF4D00] transition-colors uppercase leading-none whitespace-nowrap">
              DIVYANSH WEB SERVICES
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`font-body text-xs font-extrabold uppercase tracking-[0.12em] transition-colors duration-200 whitespace-nowrap shrink-0 ${
                  isActive(link.path)
                    ? 'text-[#FF4D00]'
                    : 'text-[#111111] hover:text-[#FF4D00]'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <button
              type="button"
              onClick={() => openInquiryModal()}
              className="brutal-btn-primary type-btn px-5 py-2.5 text-xs shrink-0 cursor-pointer"
            >
              Start a Project
            </button>
          </nav>

          <button
            className="lg:hidden text-[#111111] bg-white border-2 border-[#111111] shadow-[3px_3px_0px_#111111] rounded-lg p-2 cursor-pointer"
            style={{ position: 'relative', zIndex: 10000 }}
            onClick={isMenuOpen ? closeMenu : openMenu}
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMenuOpen}
          >
            <div className="w-5 h-4 flex flex-col justify-between overflow-hidden">
              <span
                className={`w-full h-0.5 bg-[#111111] transition-transform duration-300 ${
                  isMenuOpen ? 'translate-y-[7px] rotate-45' : ''
                }`}
              ></span>
              <span
                className={`w-full h-0.5 bg-[#111111] transition-opacity duration-300 ${
                  isMenuOpen ? 'opacity-0' : ''
                }`}
              ></span>
              <span
                className={`w-full h-0.5 bg-[#111111] transition-transform duration-300 ${
                  isMenuOpen ? '-translate-y-[7px] -rotate-45' : ''
                }`}
              ></span>
            </div>
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        {isMenuOpen && (
          <div
            className="lg:hidden p-8 sm:p-10 flex flex-col justify-center gap-8 bg-dot-grid"
            style={{
              position: 'fixed',
              top: '0',
              left: '0',
              width: '100vw',
              height: '100vh',
              zIndex: 9999,
              overflowY: 'auto',
            }}
          >
            <button
              className="absolute top-5 right-5 w-11 h-11 flex items-center justify-center text-[#111111] bg-white border-2 border-[#111111] shadow-[3px_3px_0px_#111111] rounded-lg hover:bg-[#FFC72C] transition-all cursor-pointer"
              onClick={closeMenu}
              aria-label="Close menu"
            >
              <svg className="w-5 h-5 stroke-current" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={(e) => {
                    e.preventDefault();
                    closeMenu();
                    navigate(link.path);
                    window.scrollTo(0, 0);
                  }}
                  className={`font-display text-3xl sm:text-4xl uppercase tracking-tight transition-colors ${
                    isActive(link.path) ? 'text-[#FF4D00]' : 'text-[#111111] hover:text-[#FF4D00]'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                closeMenu();
                openInquiryModal();
              }}
              className="brutal-btn-primary type-btn mt-4 py-4 px-6 text-center cursor-pointer"
            >
              Start a Project
            </button>
          </div>
        )}
      </header>
      <div style={{ height: '72px' }}></div>

      <main className="flex-grow relative z-10">{children}</main>

      <footer className="bg-[#111111] text-[#FAF6F0] border-t-2 border-[#111111] pt-16 md:pt-24 pb-12 px-4 md:px-6 relative z-10 max-w-full overflow-x-clip">
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-14 mb-12 md:mb-16 text-center md:text-left">
            <div className="md:col-span-2 flex flex-col items-center md:items-start">
              <div className="flex items-center gap-3 mb-4">
                <span className="w-10 h-10 rounded-lg bg-[#FF4D00] border-2 border-[#FAF6F0] overflow-hidden flex items-center justify-center shrink-0">
                  <img
                    src="https://i.ibb.co/8FH7y5P/Bold-Orange-DW-App-Icon.png"
                    alt="Divyansh Web Services logo"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </span>
                <h3 className="font-display text-xl md:text-2xl tracking-tight uppercase leading-tight">
                  <span className="text-[#FAF6F0]">DIVYANSH</span>{' '}
                  <span className="text-[#FF4D00]">WEB SERVICES.</span>
                </h3>
              </div>
              <p className="type-body max-w-md text-[#D6CFC5]">
                Affordable, mobile-friendly websites for coaching institutes, clinics, and small businesses in Delhi.
              </p>
            </div>

            <div>
              <h4 className="type-label text-[#FFC72C] mb-5">Navigation</h4>
              <ul className="space-y-3">
                {navLinks.map((link) => (
                  <li key={link.path}>
                    <Link
                      to={link.path}
                      className="type-body text-[#D6CFC5] hover:text-[#FF4D00] transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col items-center md:items-start">
              <h4 className="type-label text-[#FFC72C] mb-5">Contact</h4>
              <div className="space-y-3">
                <p className="type-body text-[#D6CFC5]">{BUSINESS_INFO.location}</p>
                <a
                  href={`tel:${BUSINESS_INFO.phone}`}
                  className="block type-body font-bold text-[#FAF6F0] hover:text-[#FF4D00] transition-colors tabular-nums"
                >
                  {BUSINESS_INFO.phone}
                </a>
                <a
                  href={`mailto:${BUSINESS_INFO.email}`}
                  className="block type-body font-bold text-[#FAF6F0] hover:text-[#FF4D00] transition-colors break-all"
                >
                  {BUSINESS_INFO.email}
                </a>
              </div>
            </div>
          </div>

          {/* Bold Editorial Footer Wordmark */}
          <div className="w-full overflow-hidden select-none my-8 md:my-10 pt-8 border-t-2 border-white/15 flex flex-col justify-center items-center text-center">
            <h2 className="font-display flex flex-col items-center justify-center text-center tracking-tight uppercase leading-[0.9] px-2 w-full">
              <span className="text-[14vw] sm:text-[13vw] md:text-[11.5vw] lg:text-[10.5vw] block text-[#FAF6F0]">
                DIVYANSH
              </span>
              <span className="text-[9.2vw] sm:text-[8.6vw] md:text-[7.8vw] lg:text-[7.2vw] block mt-1 sm:mt-2 text-[#FF4D00]">
                WEB SERVICES
              </span>
            </h2>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center pt-6 border-t border-white/15 gap-4">
            <p className="font-body text-xs font-extrabold uppercase tracking-[0.14em] text-[#A8A29E] text-center md:text-left">
              © {new Date().getFullYear()} DIVYANSH WEB SERVICES — BUILT IN DELHI
            </p>
            <div className="flex flex-wrap gap-6 justify-center items-center">
              <a
                href={`https://wa.me/${BUSINESS_INFO.whatsapp}`}
                className="font-body text-xs font-extrabold uppercase tracking-[0.14em] text-[#FFC72C] hover:text-[#FF4D00] transition-colors"
              >
                WhatsApp Direct ↗
              </a>
              <span className="font-body text-xs font-bold uppercase tracking-[0.12em] text-[#A8A29E] cursor-default">
                No Drama · Just Delivery
              </span>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Quick-Contact Dock (Shows 'Fill your enquiry →' pill after 10 seconds) */}
      <div className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-[950] flex items-center gap-3">
        <AnimatePresence>
          {showEnquiryPill && !isInquiryOpen && (
            <motion.button
              type="button"
              initial={{ opacity: 0, x: 20, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 14, scale: 0.92 }}
              transition={{ type: 'spring', stiffness: 360, damping: 26 }}
              onClick={() => openInquiryModal()}
              className="bg-[#FFC72C] text-[#111111] border-2 border-[#111111] shadow-[4px_4px_0px_#111111] hover:bg-[#FF4D00] hover:text-white hover:-translate-y-0.5 active:translate-y-0.5 transition-colors rounded-full px-5 py-2.5 font-body text-sm font-extrabold tracking-tight whitespace-nowrap flex items-center gap-1.5 cursor-pointer"
            >
              <span>Fill your enquiry</span>
              <span aria-hidden="true">→</span>
            </motion.button>
          )}
        </AnimatePresence>

        <button
          type="button"
          onClick={() => openInquiryModal()}
          aria-label="Open quick project inquiry form"
          title="Start a Project"
          className="relative w-14 h-14 rounded-full bg-[#FF4D00] border-2 border-[#111111] shadow-[4px_4px_0px_#111111] hover:-translate-y-0.5 active:translate-y-0.5 transition-all flex items-center justify-center shrink-0 cursor-pointer"
        >
          <img
            src="https://i.ibb.co/8FH7y5P/Bold-Orange-DW-App-Icon.png"
            alt="Divyansh Web Services"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover rounded-full"
          />
          <span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-[#FFC72C] border-2 border-[#111111]" />
        </button>
      </div>
    </div>
  );
};

export default Layout;
