
import React, { useState, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { websiteInfo } from '../data/website/info';
 
// Import language files statically
import enFeatures from './en/features.json';
import zhFeatures from './zh/features.json';
import jaFeatures from './ja/features.json';
import esFeatures from './es/features.json';

// Create a language map
const languageMap = {
  en: enFeatures,
  zh: zhFeatures,
  ja: jaFeatures,
  es: esFeatures,
};

const Features: React.FC = () => {
  const { currentLanguage } = useLanguage();
  const [pageContent, setPageContent] = useState<any>(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const loadContent = () => {
      try {
        const content = languageMap[currentLanguage?.code as keyof typeof languageMap] ?? languageMap.en;
        setPageContent(content);
      } catch (err) {
        console.error(`Failed to load ${currentLanguage?.code} content:`, err);
        setPageContent(languageMap.en);
      }
    };
    loadContent();
  }, [currentLanguage]);

  if (!pageContent) {
    return <div className="text-center py-10">Loading...</div>;
  }

  const filteredItems = pageContent.features.items.filter((item: any) =>
    item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="features-container min-h-screen bg-gray-100">
      {/* Hero Section */}
      <div className="hero-section bg-gradient-to-r from-green-500 to-blue-600 text-white py-16 text-center">
      
        <p className="text-lg md:text-xl max-w-2xl mx-auto">{pageContent.hero.subtitle}</p>
      </div>

      {/* Features Section */}
      <div className="features-section max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-semibold text-gray-900">{pageContent.features.title}</h2>
          <input
            type="text"
            placeholder="Search features..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full max-w-xs p-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>
        <div className="feature-categories grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
          {pageContent.features.categories.map((category: string, index: number) => (
            <div key={index} className="category-item bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
              <h3 className="text-xl font-medium text-gray-700 mb-4">{category}</h3>
              <ul className="space-y-4">
                {filteredItems
                  .filter((item: any) => item.category === category)
                  .map((item: any) => (
                    <li key={item.id} className="feature-item">
                      <div className="p-4 border border-gray-200 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors">
                        <h4 className="text-lg font-semibold text-gray-800 mb-2">{item.title}</h4>
                        <p className="text-gray-600 mb-3">{item.description}</p>
                        <div className="meta-info flex justify-between text-sm text-gray-500">
                          <span>By {item.author}</span>
                          <span>{item.date}</span>
                        </div>
                        <img
                          src={item.image}
                          alt={item.title}
                          className="feature-image mt-2 w-full h-48 object-cover rounded-md"
                        />
                      </div>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Get Started Section */}
      <div className="get-started-section bg-gray-800 text-white py-16 text-center">
        <h2 className="text-3xl font-bold mb-6">Get Started with {websiteInfo.name}</h2>
        <p className="text-lg mb-8 max-w-2xl mx-auto">
          Transform your mining operations with our sustainable ESG solutions. Join a global network of leaders today!
        </p>
        <div className="space-x-4">
          <button className="bg-green-500 hover:bg-green-600 text-white font-semibold py-3 px-6 rounded-lg shadow-md transition-colors">
            Start Free Trial
          </button>
          <button className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 px-6 rounded-lg shadow-md transition-colors">
            Contact Support
          </button>
        </div>
      </div>
    </div>
  );
};

export default Features;
