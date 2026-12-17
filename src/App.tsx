import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { LanguageProvider } from './contexts/LanguageContext';
import Header from './components/Layout/Header';
import Footer from './components/Layout/Footer';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './views/Home';
import About from './views/About';
import Login from './views/Login';
import Signup from './views/Signup';
import Privacy from './views/Privacy';
import Blog from './views/Blog';
import Cookies from './views/Cookies';
import Terms from './views/Terms';

import FAQs from './views/Faqs';


import Join from './views/Services/JoinChurches';
import Donate from './views/Services/Donate';
import Pledges from './views/Services/Pledges';
import ManageEvents from './views/Services/ManageEvents';
import Pricing from './views/Pricing';
import Contact from './views/Contact';
import Features from './views/Features';




function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <Router>
          <div className="min-h-screen flex flex-col">
            <Header />
            <main className="flex-1">
                <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                
                <Route path="/blogs" element={<Blog />} />
             
               
                
                
               
               
                <Route path="/faqs" element={<FAQs />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
                <Route path="/privacy" element={<Privacy />} />
                <Route path="/terms" element={<Terms />} />
                <Route path="/cookies" element={<Cookies />} />
                
                <Route path="/pricing" element={<Pricing />} />
                <Route path="/contact" element={<Contact />} />
                
                
                <Route path="/analytics" element={<Features />} />
                <Route path="/features" element={<Features />} />
               
                

               
               
                <Route path="/join-churches" element={ <ProtectedRoute> <Join/> </ProtectedRoute>} />
                <Route path="/investors" element={ <ProtectedRoute> <Donate/> </ProtectedRoute>} />
                <Route path="/mining" element={ <ProtectedRoute> <Pledges/> </ProtectedRoute>} />
                <Route path="/manage-events" element={ <ProtectedRoute> <ManageEvents/> </ProtectedRoute>} />
               
             
               
               
               
    




            
                

                </Routes>
            </main>
            <Footer />
          </div>
        </Router>
      </AuthProvider>
    </LanguageProvider>
  );
}

export default App;