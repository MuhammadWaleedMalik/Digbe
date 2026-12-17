import React, { useMemo, Suspense, lazy } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { websiteInfo } from '../data/website/info';
import { colors } from '../data/colors/theme';

const LazyImage = lazy(() => import('../components/LazyImage'));
const LazyVideo = lazy(() => import('../components/LazyVideo'));

// Import language files
import enHome from '../data/text/en/home.json';
import zhHome from '../data/text/zh/home.json';
import jaHome from '../data/text/ja/home.json';
import esHome from '../data/text/es/home.json';

const languageMap = {
  en: enHome,
  zh: zhHome,
  ja: jaHome,
  es: esHome,
};

interface HomeContent {
  page1?: {
    title?: string;
    subtitle?: string;
    description?: string;
    cta1?: { text?: string; to?: string };
    cta2?: { text?: string; to?: string };
  };
  page2?: {
    title?: string;
    features?: Array<{ 
      title?: string; 
      description?: string;
      image?: string;
      cta?: { text?: string; to?: string };
    }>;
  };
  page3?: {
    title?: string;
    partners?: Array<{ name?: string; logo?: string }>;
  };
  page4?: {
    title?: string;
    testimonials?: Array<{
      name?: string;
      role?: string;
      comment?: string;
      image?: string;
    }>;
  };
  page5?: {
    title?: string;
    options?: Array<{
      title?: string;
      description?: string;
      icon?: string;
      cta?: { text?: string; to?: string };
    }>;
  };
  page6?: {
    title?: string;
    points?: Array<{ text?: string }>;
  };
  page7?: {
    title?: string;
    blogs?: Array<{
      title?: string;
      date?: string;
      excerpt?: string;
      image?: string;
      readTime?: string;
      url?: string;
    }>;
  };
  page8?: {
    title?: string;
    subtitle?: string;
    cta?: { text?: string; to?: string };
  };
  page9?: {
    title?: string;
    subtitle?: string;
    cta?: { text?: string; to?: string };
  };
  page10?: {
    title?: string;
    stakeholders?: Array<{ name?: string; logo?: string }>;
  };
}

const Home: React.FC = () => {
  const { currentLanguage } = useLanguage();
  const defaultContent = languageMap.en as HomeContent;

  const pageContent = useMemo<HomeContent>(() => {
    return languageMap[currentLanguage?.code as keyof typeof languageMap] || defaultContent;
  }, [currentLanguage?.code]);

  // Main images array
  const mainImages = {
    heroBg: 'https://digbee.com/assets/hero-home@1x-57965f8d.jpg',
    featureImages: [
      'https://digbee.com/assets/cardDigbeeESG-f635dbf4.png',
      'https://digbee.com/assets/cardDigbeeData-2e3d96f8.png',
      'https://example.com/images/feature3.jpg',
    ],
    partnerLogos: [
        "https://digbee.com/assets/logo-tembo-26a327d8.png",
        "data:image/png;base64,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",
        "https://digbee.com/assets/logo-bmo-f0674955.png",
        "https://digbee.com/assets/logo-redfort-f9a0ae89.png",
        "https://digbee.com/assets/logo-newton-1bb30473.png",
        "https://digbee.com/assets/logo-redfort-f9a0ae89.png",
        "https://digbee.com/assets/logo-arch-ef0a972d.png",
        "https://digbee.com/assets/logo-spangel-d4f29c2b.png",
        "https://digbee.com/assets/logo-premiermilton-767a67bd.png" ,
        "https://digbee.com/assets/logo-anglo-0f365382.png",
        "https://digbee.com/assets/logo-smithwilliamson-b45c2eaa.png",
        "https://digbee.com/assets/logo-spangel-d4f29c2b.png",
        
    ],
    testimonialAvatars: [
      'https://example.com/images/avatars/person1.jpg',
      'https://example.com/images/avatars/person2.jpg',
      'https://example.com/images/avatars/person3.jpg',
      'https://example.com/images/avatars/person4.jpg',
      'https://example.com/images/avatars/person5.jpg'
    ],
    optionIcons: [
      'https://www.shutterstock.com/image-vector/miner-icon-vector-sign-symbol-260nw-688650625.jpg',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRo4YRW9e6P34BCxRWflbxjpHGPBSpbZa7aX2o6xiguOT8RV1ElJsRGFOpeY4YlFqbjTl0&usqp=CAU',
    ],
    blogImages: [
      'https://news.thedigbee.com/wp-content/uploads/2024/11/a_collection_of_sustainability_reports-768x430.png',
   
    ],
    stakeholderLogos: [
        "https://s3-eu-west-2.amazonaws.com/thedigbee-pu/production/uploads/logo-489-81d851ba-eb05-486e-9a16-e8412f6fab6f.png",
        "https://s3-eu-west-2.amazonaws.com/thedigbee-pu/production/uploads/logo-489-cbdbfc0f-840e-4037-b2bb-c506bb8f1f73.png",
        "https://s3-eu-west-2.amazonaws.com/thedigbee-pu/production/uploads/logo-489-250b3fb1-65e9-48f3-921f-805fb5743526.png",
        "https://s3-eu-west-2.amazonaws.com/thedigbee-pu/production/uploads/logo-8747-41823eb5-01cd-4f2f-997b-d892e9802d03.png",
        "https://s3-eu-west-2.amazonaws.com/thedigbee-pu/production/uploads/logo-8747-41823eb5-01cd-4f2f-997b-d892e9802d03.png",
        "https://s3-eu-west-2.amazonaws.com/thedigbee-pu/production/uploads/logo-489-3f01ffd8-d00c-4824-94bd-74ccbb31c4ad.png",
        "https://s3-eu-west-2.amazonaws.com/thedigbee-pu/production/uploads/logo-8747-96affdc6-4a89-4fc7-a1ae-f4d1ea89e777.jpg",
        "https://digbee.com/assets/logo-pella-698384ce.png",
        "https://digbee.com/assets/logo-tharisa-504d8bc8.png",
        "https://digbee.com/assets/logo-tamesis-caa9a3cc.png",
        "https://digbee.com/assets/logo-camino-5de07a13.png",
        "https://digbee.com/assets/logo-sectorinvestments-be9a5ba1.png"
    
      ]
  };

  // Primary color variable
  const primaryColor = '#F94E4F';

  return (
    <div className="min-h-screen overflow-x-hidden bg-white">
      {/* Page 1 - Hero Section with Background Image */}
      <section 
        className="min-h-screen flex items-center py-20 px-6 lg:px-8 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${mainImages.heroBg})` }}
      >
        <div className="w-full relative   bg-transoarent  p-2 py-10 top-40 rounded-xl">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-white first-line:">
              {pageContent.page1?.title}
          </h1>
          <h2 className="text-2xl md:text-3xl text-gray-200 mb-6">
            {pageContent.page1?.subtitle}
          </h2>
          <p className="text-lg text-gray-200 mb-8">
            {pageContent.page1?.description}
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              to={pageContent.page1?.cta1?.to || 'about'}
              className="px-8 py-3 rounded-lg font-medium text-white transition-colors"
              style={{ backgroundColor: "#8C1652"}}
            >
              {pageContent.page1?.cta1?.text}
            </Link>
    
          </div>
        </div>
      </section>

      {/* Page 2 - Features with Image Left, Content Right */}
      <section className="py-28 px-14 lg:px-20 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-3xl mb-12 text-black">
            {pageContent.page2?.title}
          </h2>
          
          {pageContent.page2?.features?.map((feature, index) => (
            <div key={index} className="grid grid-cols-1 shadow-lg lg:grid-cols-2 gap-12 items-center mb-16">
              {/* Left Side - Image */}
              <div className="order-1 w-full h-full  lg:order-1">
                <div className="rounded-xl overflow-hidden ">
                  <Suspense fallback={<div className="w-3/4 h-full object-contain" />}>
                    <LazyImage 
                      src={mainImages.featureImages[index] || feature.image || ''}
                      alt={feature.title || ''}
                      className="w-3/4 h-full object-contain"
                    />
                  </Suspense>
                </div>
              </div>

              {/* Right Side - Content */}
              <div className="order-1 lg:order-1">
                <h3 className="text-2xl font-bold mb-4 text-black">
                  {feature.title}
                </h3>
                <p className="text-gray-600 mb-6">
                  {feature.description}
                </p>
                {feature.cta && (
                  <Link
                    to={feature.cta.to || '#'}
                    className="inline-block px-6 py-2 rounded-lg font-medium text-white transition-colors"
                    style={{ backgroundColor: primaryColor }}
                  >
                    {feature.cta.text}
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Page 3 - Trusted Partners */}
      <section className="py-20 px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-black">
            {pageContent.page3?.title}
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {pageContent.page3?.partners?.map((partner, index) => (
              <div key={index} className="flex items-center justify-center p-4 bg-white rounded-lg shadow-sm">
                <Suspense fallback={<div className="w-32 h-16 bg-gray-200 animate-pulse" />}>
                  <LazyImage 
                    src={mainImages.partnerLogos[index] || partner.logo || ''}
                    alt={partner.name || ''}
                    className="w-full h-full object-contain"
                  />
                </Suspense>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Page 4 - Testimonials Slider */}
      <section className="py-20 px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-black">
            {pageContent.page4?.title}
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {pageContent.page4?.testimonials?.map((testimonial, index) => (
              <div key={index} className="bg-gray-50 p-8 rounded-xl shadow-sm">
                <div className="flex items-center mb-6">
                  <div className="w-16 h-16 rounded-full overflow-hidden mr-4">
                    <Suspense fallback={<div className="w-full h-full bg-gray-200 animate-pulse" />}>
                      <LazyImage 
                        src={mainImages.testimonialAvatars[index] || testimonial.image || ''}
                        alt={testimonial.name || ''}
                        className="w-full h-full object-cover"
                      />
                    </Suspense>
                  </div>
                  <div>
                    <h4 className="font-bold text-black">{testimonial.name}</h4>
                    <p className="text-sm text-gray-500">{testimonial.role}</p>
                  </div>
                </div>
                <p className="text-gray-600 italic">"{testimonial.comment}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Page 5 - How Can We Help You */}
      <section className="py-20 px-6 lg:px-8 shadow-lg bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-5xl mt-12 mb-12 text-black">
            {pageContent.page5?.title}
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {pageContent.page5?.options?.map((option, index) => (
              <div key={index} className="bg-white p-8 rounded-xl shadow-sm">
                <div className="w-16 h-16 mb-6 flex items-center justify-center rounded-full bg-gray-100">
                  <Suspense fallback={<div className="w-8 h-8 bg-gray-300 animate-pulse rounded" />}>
                    <LazyImage 
                      src={mainImages.optionIcons[index] || option.icon || ''}
                      alt={option.title || ''}
                      className="w-full h-full object-contain"
                    />
                  </Suspense>
                </div>
                <h3 className="text-xl font-bold mb-4 text-black">{option.title}</h3>
                <p className="text-gray-600 mb-6">{option.description}</p>
                {option.cta && (
                  <Link
                    to={option.cta.to || '#'}
                    className="inline-flex items-center text-blue-600 font-medium"
                  >
                    {option.cta.text}
                    <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Page 6 - Points List */}
      <section className="py-20 px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-1 px-20 gap-12">
          <div>
            <h2 className="text-3xl md:text-2xl w-full p-3 mb-8 text-white" style={{backgroundColor : "#8C1652"}}>
              {pageContent.page6?.title}
            </h2>
          </div>
          
          <div>
            <ol className="list-decimal list-inside space-y-4">
              {pageContent.page6?.points?.map((point, index) => (
                <li key={index} className="text-lg p-6 mb-6 text-gray-700">
                  {point.text}
                  <hr className='bg-gray-800 mt-3'/>
                </li>

                
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Page 7 - Latest From Us */}
      <section className="py-20 px-6 lg:px-8">
          <h2 className="text-3xl md:text-6xl  mb-12 text-black">
            {pageContent.page7?.title}
          </h2>
        <div className="max-w-7xl mx-auto p-20" style={{backgroundColor : "#1C3B4E"}}>
          
          {pageContent.page7?.blogs?.slice(0, 1).map((blog, index) => (
            <div key={index} className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-2xl font-bold mb-4 " style={{color : "#C9B066"}} >{blog.title}</h3>
                <div className="flex justify-between text-sm text-gray-100 mb-4">
                  <span>{blog.date}</span>
                  <span>{blog.readTime}</span>
                </div>
                <p className="text-gray-300 mb-6">{blog.excerpt}</p>
                <Link
                  to={blog.url || 'blogs'}
                  className="inline-flex items-center text-blue-600 font-medium"
                >
                  Read More
                  <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
              
              <div className="rounded-xl overflow-hidden shadow-xl">
                <Suspense fallback={<div className="aspect-video bg-gray-200 animate-pulse" />}>
                  <LazyImage 
                    src={mainImages.blogImages[index] || blog.image || ''}
                    alt={blog.title || ''}
                    className="w-full h-auto"
                  />
                </Suspense>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Page 8 - Background Image with Text */}
      <section 
        className="py-20 px-6 lg:px-8 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(https://digbee.com/assets/plants-mobile-4c0de0a7.png)` }}
      >
        <div className="max-w-7xl mx-auto bg-transparent p-8 rounded-xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-black">
            {pageContent.page8?.title}
          </h2>
          <p className="text-xl text-gray-700 mb-8">
            {pageContent.page8?.subtitle}
          </p>
          {pageContent.page8?.cta && (
            <Link
              to={pageContent.page8?.cta.to || '#'}
              className="inline-block px-8 py-3 rounded-lg font-medium text-white transition-colors"
              style={{ backgroundColor: primaryColor }}
            >
              {pageContent.page8?.cta.text}
            </Link>
          )}
        </div>
      </section>

      {/* Page 9 - Signup Section */}
      <section className="py-20 px-6 lg:px-8" style={{backgroundColor : "#8C1652"}}>
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-6xl  mb-4 text-white">
              {pageContent.page9?.title}
            </h2>
            <p className="text-xl text-gray-100 mb-6">
              {pageContent.page9?.subtitle}
            </p>
          </div>
          
          <div className="p-8 rounded-xl" style={{backgroundColor : "#8C1652"}}>
            <h3 className="text-2xl font-bold mb-6 text-black">Sign up for updates</h3>
            <div className="flex flex-col sm:flex-row gap-4">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="flex-1 px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              {pageContent.page9?.cta && (
                <Link
                  to={pageContent.page9?.cta.to || '#'}
                  className="px-6 py-3 rounded-lg font-medium text-white text-center transition-colors"
                  style={{ backgroundColor: primaryColor }}
                >
                  {pageContent.page9?.cta.text}
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Page 10 - Stakeholders */}
      <section className="py-20 px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-black">
            {pageContent.page10?.title}
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {pageContent.page10?.stakeholders?.map((stakeholder, index) => (
              <div key={index} className="flex items-center justify-center p-4 bg-white rounded-lg shadow-sm">
                <Suspense fallback={<div className="w-32 h-16 bg-gray-200 animate-pulse" />}>
                  <LazyImage 
                    src={mainImages.stakeholderLogos[index] || stakeholder.logo || ''}
                    alt={stakeholder.name || ''}
                    className="w-full h-full object-contain"
                  />
                </Suspense>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;