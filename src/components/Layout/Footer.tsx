import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { colors } from '../../data/colors/theme';
import { useLanguage } from '../../contexts/LanguageContext';
import { websiteInfo } from '../../data/website/info';

// Import language files statically
import enFooter from './en/footer.json';
import zhFooter from './zh/footer.json';
import jaFooter from './ja/footer.json';
import esFooter from './es/footer.json';

// Create a language map
const languageMap = {
  en: enFooter,
  zh: zhFooter,
  ja: jaFooter,
  es: esFooter,
};

interface FooterContent {
  logoAlt: string;
  quickLinks: string;
  explore: string;
  home: string;
  exploreMiningData: string;
  exploreDigbeeESG: string;
  newsEvents: string;
  about: string;
  faqs: string;
  pricing: string;
  contact: string;
  esgDisclosures: string;
  caseStudies: string;
  support: string;
  followUs: string;
  bookDemo: string;
  registerNow: string;
  cookiePolicy: string;
  okDismiss: string;
}

const Footer: React.FC = () => {
  const [footerContent, setFooterContent] = useState<FooterContent | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { currentLanguage, changeLanguage } = useLanguage();

  useEffect(() => {
    const loadContent = () => {
      setIsLoading(true);
      try {
        const content = languageMap[currentLanguage?.code as keyof typeof languageMap] ?? languageMap.en;
        setFooterContent(content);
      } catch (err) {
        console.error(`Failed to load ${currentLanguage?.code} content:`, err);
        setFooterContent(languageMap.en);
      } finally {
        setIsLoading(false);
      }
    };

    loadContent();
  }, [currentLanguage]);

  if (isLoading || !footerContent) {
    return null;
  }

  return (
    <motion.footer
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full bg-gray-800 text-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-row justify-between space-y-6">
          {/* Left Section - Logo and Description */}
          <div className="flex flex-col items-start space-y-4">
            <div className="flex flex-col items-center space-x-2">
              <img 
                src={websiteInfo.logo} 
                alt={footerContent.logoAlt} 
                className="h-12 w-auto"
              />
              <h2 className="text-xl font-bold"></h2>
            </div>
            <p className="text-sm w-2/3">
              We are a technology company that builds solutions for the extractive mining industry. With our mining ESG disclosure platform and mining database
            </p>
            <div className="flex space-x-4">
              <span>{footerContent.followUs}</span>
              <span>📱</span> <span>🐦</span>
            </div>
          </div>

          {/* Middle Section - Quick Links */}
          <div className="flex flex-col px-20 space-y-4">
            <h3 className="text-lg font-semibold">{footerContent.quickLinks}</h3>
            <Link to="/" className="text-sm hover:underline">{footerContent.home}</Link>
            <Link to="/mining-data" className="text-sm hover:underline">{footerContent.exploreMiningData}</Link>
            <Link to="/privacy" className="text-sm hover:underline">{footerContent.exploreDigbeeESG}</Link>
            <Link to="/blogs" className="text-sm hover:underline">{footerContent.newsEvents}</Link>
            <Link to="/about" className="text-sm hover:underline">{footerContent.about}</Link>
            <Link to="/faqs" className="text-sm hover:underline">{footerContent.faqs}</Link>
            <Link to="/pricing" className="text-sm hover:underline">{footerContent.pricing}</Link>
            <Link to="/contact" className="text-sm hover:underline">{footerContent.contact}</Link>
          </div>

       
       
          {/* Call to Action Buttons */}
          <div className="flex   items-start space-y-4">
            <Link  to={"/signup"}
              className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700">{footerContent.registerNow}     
            </Link>
          </div>
        </div>
        <div className="mt-8 p-10 border-t border-gray-700 text-center text-sm" style={{backgroundColor : "#375B74"}}>
          <span>{footerContent.cookiePolicy}</span>
          <button className="ml-2 px-4 py-1 bg-white text-gray-800 rounded hover:bg-gray-200">{footerContent.okDismiss}</button>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;