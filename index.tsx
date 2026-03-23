
import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { UrlForm } from './components/UrlForm';
import { ResultCard } from './components/ResultCard';
import { StatsSection } from './components/StatsSection';
import { urlService } from './services/urlService';
import { ShortUrl } from './types';
// Fixed react-router-dom missing exports (HashRouter, Routes, Route, useParams, useNavigate) by ensuring standard v6 import syntax.
import { HashRouter as Router, Routes, Route, useParams, useNavigate } from 'react-router-dom';
import { Zap, Shield, Wand2, AlertTriangle } from 'lucide-react';

const RedirectHandler: React.FC = () => {
  const { code } = useParams<{ code: string }>();
  const navigate = useNavigate();
  const [error, setError] = useState(false);

  useEffect(() => {
    const resolveLink = async () => {
      if (code) {
        const urlRecord = await urlService.getByCode(code);
        if (urlRecord) {
          window.location.href = urlRecord.original_url;
        } else {
          setError(true);
          setTimeout(() => navigate('/'), 3000);
        }
      }
    };
    resolveLink();
  }, [code, navigate]);

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white p-4">
        <div className="text-center max-w-sm">
          <div className="bg-red-100 text-red-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
            <AlertTriangle size={32} />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Link Not Found</h2>
          <p className="text-gray-600">The link you're looking for doesn't exist or has been removed. Redirecting home...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
        <p className="mt-4 text-gray-600 font-medium">Redirecting you to your destination...</p>
      </div>
    </div>
  );
};

const HomePage: React.FC = () => {
  const [result, setResult] = useState<ShortUrl | null>(null);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="pt-20 pb-12 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-7xl font-black tracking-tight text-gray-900 mb-6 leading-tight">
              Smarter links, <br/><span className="text-blue-600">better branding.</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-10">
              Shorten URLs with custom aliases, track performance, and generate beautiful QR codes in seconds. Powered by urlde Cloud.
            </p>
            <UrlForm onSuccess={setResult} />
          </div>
        </section>

        {/* Result Display */}
        {result && <ResultCard url={result} />}

        {/* Feature Highlights */}
        <section className="max-w-6xl mx-auto mt-32 px-4 grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="bg-blue-100 text-blue-600 w-12 h-12 rounded-xl flex items-center justify-center mb-6">
              <Zap size={24} />
            </div>
            <h3 className="text-xl font-bold mb-3">Cloud Storage</h3>
            <p className="text-gray-500 leading-relaxed">Your links are stored securely in the cloud, accessible anytime, anywhere with zero downtime.</p>
          </div>
          <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="bg-green-100 text-green-600 w-12 h-12 rounded-xl flex items-center justify-center mb-6">
              <Shield size={24} />
            </div>
            <h3 className="text-xl font-bold mb-3">Advanced Security</h3>
            <p className="text-gray-500 leading-relaxed">Every link is screened against major databases to ensure your audience remains safe from phishing.</p>
          </div>
          <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="bg-purple-100 text-purple-600 w-12 h-12 rounded-xl flex items-center justify-center mb-6">
              <Wand2 size={24} />
            </div>
            <h3 className="text-xl font-bold mb-3">Custom Aliases</h3>
            <p className="text-gray-500 leading-relaxed">Ditch the random characters. Create vanity URLs that users actually want to click on.</p>
          </div>
        </section>

        <StatsSection />
      </main>
      
      <Footer />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/s/:code" element={<RedirectHandler />} />
      </Routes>
    </Router>
  );
};

export default App;
