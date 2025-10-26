
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Menu, X, Globe, LogOut } from 'lucide-react';
import { colors } from '../../data/colors/theme';
import { useAuth } from '../../contexts/AuthContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { websiteInfo } from '../../data/website/info';

// Import language files statically
import enHeader from './en/header.json';
import zhHeader from './zh/header.json';
import jaHeader from './ja/header.json';
import esHeader from './es/header.json';

// Create a language map
const languageMap = {
  en: enHeader,
  zh: zhHeader,
  ja: jaHeader,
  es: esHeader,
};

interface HeaderContent {
  logoAlt: string;
  nav: {
    newsEvents: string;
    about: string;
    faqs: string;
    pricing: string;
    support: string;
    contact: string;
    home: string;
    exploreMiningData: string;
    exploreDigbeeESG: string;
    signup: string;
    login: string;
    whyOrganizationsUseDigbee: string;
    bookADemo: string;
    registerForFree: string;
    logout: string;
  };
  languageSelector: {
    heading: string;
    changeLanguageLabel: string;
  };
}

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);
  const [pageContent, setPageContent] = useState<HeaderContent | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { user, logout } = useAuth();
  const { currentLanguage, changeLanguage, availableLanguages } = useLanguage();
  const navigate = useNavigate();

  useEffect(() => {
    const setFavicon = () => {
      let link = document.querySelector("link[rel~='icon']") as HTMLLinkElement;
      if (!link) {
        link = document.createElement('link');
        link.rel = 'icon';
        document.head.appendChild(link);
      }
      link.href = websiteInfo?.favicon ?? '/favicon.ico';
    };

    setFavicon();
  }, []);

  useEffect(() => {
    const loadContent = () => {
      setIsLoading(true);
      try {
        const content = languageMap[currentLanguage?.code as keyof typeof languageMap] ?? languageMap.en;
        setPageContent(content);
      } catch (err) {
        console.error(`Failed to load ${currentLanguage?.code} content:`, err);
        setPageContent(languageMap.en);
      } finally {
        setIsLoading(false);
      }
    };

    loadContent();
  }, [currentLanguage]);

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsMenuOpen(false);
  };

  const handleLanguageChange = (languageCode: string) => {
    changeLanguage(languageCode);
    setTimeout(() => setIsLanguageOpen(false), 200);
  };

  if (isLoading) {
    return (
      <div className="h-16 flex items-center justify-center bg-gray-900">
        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-white"></div>
      </div>
    );
  }

  if (!pageContent) {
    return (
      <div className="h-16 flex items-center justify-center bg-gray-900">
        <p className="text-sm font-semibold text-white">
          Content not available
        </p>
      </div>
    );
  }

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className="bg-gray-900 text-white sticky top-0 z-50"
      style={{ backgroundImage: 'url(/path-to-mountain-image.jpg)', backgroundSize: 'cover', backgroundPosition: 'center' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Left Side - Logo and Slogan */}
          <div className="flex items-center space-x-2">
            <img
              src={websiteInfo?.logo ?? '/logo.png'}
              alt={pageContent.logoAlt.replace('{websiteName}', websiteInfo?.name ?? 'Digbee')}
              className="h-10 w-auto"
            />
            <span className="text-sm font-semibold">MAKING MINING BETTER</span>
          </div>

          {/* Bottom Navigation */}
          <nav className="hidden md:flex items-center space-x-4 mt-2">
            <Link to="/" className="text-sm hover:underline">{pageContent.nav.home}</Link>
            <Link to="/analytics" className="text-sm hover:underline">{pageContent.nav.exploreMiningData}</Link>
            <Link to="/features" className="text-sm hover:underline">{pageContent.nav.exploreDigbeeESG}</Link>
            <Link to="/signup" className="text-sm hover:underline">{pageContent.nav.signup}</Link>
            <Link to="/login" className="text-sm hover:underline">{pageContent.nav.login}</Link>
            <Link to="/about" className="px-4 py-2 bg-transparent border border-white rounded hover:bg-white hover:text-gray-900">{pageContent.nav.whyOrganizationsUseDigbee}</Link>
          </nav>

          {/* Language Selector */}
          <div className="relative">
            <button
              onClick={() => setIsLanguageOpen(!isLanguageOpen)}
              className="flex items-center space-x-2 p-2 rounded-full hover:bg-gray-700 transition-colors"
              aria-label={pageContent.languageSelector.changeLanguageLabel}
            >
              <Globe size={18} />
              <span className="text-sm font-medium">{currentLanguage?.flag ?? '🌐'}</span>
            </button>
            {isLanguageOpen && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="absolute right-0 mt-2 bg-gray-800 rounded-lg shadow-xl border py-2 w-40 z-50"
                style={{ borderColor: colors.secondaryColor1 }}
              >
                <div className="px-4 py-2 text-sm font-semibold border-b" style={{ color: colors.textPrimary, borderColor: colors.secondaryColor1 }}>
                  {pageContent.languageSelector.heading}
                </div>
                {availableLanguages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => handleLanguageChange(lang.code)}
                    className={`w-full px-4 py-2 text-left hover:bg-gray-700 flex items-center space-x-2 transition-colors ${
                      currentLanguage?.code === lang.code ? 'bg-gray-700' : ''
                    }`}
                  >
                    <span>{lang.flag}</span>
                    <span
                      className="text-sm"
                      style={{
                        color: currentLanguage?.code === lang.code
                          ? colors.primaryColor1
                          : colors.textPrimary,
                      }}
                    >
                      {lang.name}
                    </span>
                  </button>
                ))}
              </motion.div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-full hover:bg-gray-700"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-gray-900 border-t border-gray-700 py-4 space-y-4"
          >
            <Link to="/news-events" className="block px-4 py-2 hover:bg-gray-700" onClick={() => setIsMenuOpen(false)}>{pageContent.nav.newsEvents}</Link>
            <Link to="/about" className="block px-4 py-2 hover:bg-gray-700" onClick={() => setIsMenuOpen(false)}>{pageContent.nav.about}</Link>
            <Link to="/faqs" className="block px-4 py-2 hover:bg-gray-700" onClick={() => setIsMenuOpen(false)}>{pageContent.nav.faqs}</Link>
            <Link to="/pricing" className="block px-4 py-2 hover:bg-gray-700" onClick={() => setIsMenuOpen(false)}>{pageContent.nav.pricing}</Link>
            <Link to="/support" className="block px-4 py-2 hover:bg-gray-700" onClick={() => setIsMenuOpen(false)}>{pageContent.nav.support}</Link>
            <Link to="/contact" className="block px-4 py-2 hover:bg-gray-700" onClick={() => setIsMenuOpen(false)}>{pageContent.nav.contact}</Link>
            <button className="block w-full text-left px-4 py-2 bg-blue-600 rounded hover:bg-blue-700" onClick={() => setIsMenuOpen(false)}>{pageContent.nav.bookADemo}</button>
            <Link to="/register" className="block w-full text-left px-4 py-2 bg-pink-600 rounded hover:bg-pink-700" onClick={() => setIsMenuOpen(false)}>{pageContent.nav.registerForFree}</Link>
            <Link to="/login" className="block w-full text-left px-4 py-2 bg-transparent border border-white rounded hover:bg-white hover:text-gray-900" onClick={() => setIsMenuOpen(false)}>{pageContent.nav.login}</Link>
            <Link to="/" className="block px-4 py-2 hover:bg-gray-700" onClick={() => setIsMenuOpen(false)}>{pageContent.nav.home}</Link>
            <Link to="/mining-data" className="block px-4 py-2 hover:bg-gray-700" onClick={() => setIsMenuOpen(false)}>{pageContent.nav.exploreMiningData}</Link>
            <Link to="/digbee-esg" className="block px-4 py-2 hover:bg-gray-700" onClick={() => setIsMenuOpen(false)}>{pageContent.nav.exploreDigbeeESG}</Link>
            <Link to="/signup" className="block px-4 py-2 hover:bg-gray-700" onClick={() => setIsMenuOpen(false)}>{pageContent.nav.signup}</Link>
            <Link to="/login" className="block px-4 py-2 hover:bg-gray-700" onClick={() => setIsMenuOpen(false)}>{pageContent.nav.login}</Link>
            <Link to="/why-digbee" className="block w-full text-left px-4 py-2 bg-transparent border border-white rounded hover:bg-white hover:text-gray-900" onClick={() => setIsMenuOpen(false)}>{pageContent.nav.whyOrganizationsUseDigbee}</Link>
          </motion.div>
        )}
      </div>
    </motion.header>
  );
};

export default Header;

