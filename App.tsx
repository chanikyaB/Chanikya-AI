
import React, { useState } from 'react';
import Header from './components/Header';
import InvestmentForm from './components/InvestmentForm';
import RecommendationTable from './components/RecommendationTable';
import AllocationChart from './components/AllocationChart';
import { UserProfile, AdvisoryResponse } from './types';
import { getInvestmentAdvice } from './services/geminiService';

const App: React.FC = () => {
  const [isStarted, setIsStarted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [advisoryData, setAdvisoryData] = useState<AdvisoryResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleStart = () => {
    setIsStarted(true);
  };

  const handleFormSubmit = async (profile: UserProfile) => {
    setIsLoading(true);
    setError(null);
    const result = await getInvestmentAdvice(profile);
    
    if (typeof result === 'string') {
      setError(result);
      setAdvisoryData(null);
    } else {
      setAdvisoryData(result);
    }
    setIsLoading(false);
    
    // Scroll to results
    setTimeout(() => {
      document.getElementById('results-section')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-grow">
        {!isStarted ? (
          <section className="bg-indigo-900 text-white py-20 px-4">
            <div className="max-w-4xl mx-auto text-center space-y-8">
              <h2 className="text-5xl md:text-7xl heading-font leading-tight">
                Secure Your Financial <span className="text-indigo-400">Future</span> Today.
              </h2>
              <p className="text-xl text-indigo-100 max-w-2xl mx-auto font-light leading-relaxed">
                Connect with our AMFI and IRDAI certified experts to build a diversified investment portfolio 
                tailored to the Indian market's dynamic landscape.
              </p>
              <div className="pt-8">
                <button
                  onClick={handleStart}
                  className="bg-white text-indigo-900 px-10 py-4 rounded-full font-bold text-lg hover:bg-indigo-50 transition shadow-xl"
                >
                  Type "start" to Begin Advisory
                </button>
                <div className="mt-4 flex items-center justify-center space-x-6 text-xs text-indigo-300 font-medium uppercase tracking-widest">
                  <span>SEBI Registered</span>
                  <span>•</span>
                  <span>AMFI Certified</span>
                  <span>•</span>
                  <span>IRDAI Certified</span>
                </div>
              </div>
            </div>
          </section>
        ) : (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
            <section className="max-w-4xl mx-auto">
              <div className="text-center mb-10">
                <h3 className="text-3xl font-bold text-slate-900 mb-2">Portfolio Customization</h3>
                <p className="text-slate-500">Provide your details to receive a personalized investment strategy compliant with Indian regulations.</p>
              </div>
              <InvestmentForm onSubmit={handleFormSubmit} isLoading={isLoading} />
            </section>

            {error && (
              <div className="max-w-4xl mx-auto p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg flex items-center">
                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
                {error}
              </div>
            )}

            {advisoryData && (
              <section id="results-section" className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
                <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
                  <div className="flex flex-col md:flex-row gap-8 items-center">
                    <div className="flex-1 space-y-4">
                      <h4 className="text-2xl font-bold text-slate-900">Your Recommended Strategy</h4>
                      <p className="text-slate-600 leading-relaxed italic border-l-4 border-indigo-600 pl-4">
                        {advisoryData.overallStrategy}
                      </p>
                    </div>
                    <div className="w-full md:w-80 bg-slate-50 rounded-xl p-4">
                      <h5 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-4 text-center">Asset Allocation Mix</h5>
                      <AllocationChart recommendations={advisoryData.recommendations} />
                    </div>
                  </div>
                </div>

                <RecommendationTable recommendations={advisoryData.recommendations} />

                <div className="bg-slate-50 p-8 rounded-2xl border border-slate-200 space-y-4">
                  <h5 className="text-sm font-bold text-slate-900 uppercase tracking-widest flex items-center">
                    <svg className="w-4 h-4 mr-2 text-indigo-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M2.166 15.833L15 1.917l1.417 1.417L3.583 17.25z" clipRule="evenodd" />
                      <path d="M18 13a5 5 0 11-10 0 5 5 0 0110 0z" />
                    </svg>
                    Statutory Risk Disclosure
                  </h5>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    {advisoryData.riskDisclosure}
                  </p>
                  <p className="text-[10px] text-slate-400">
                    Disclaimer: Market-linked investments are subject to market risks. Past performance is not indicative of future returns. 
                    Insurance products are recommended for risk protection or legitimate financial planning needs. 
                    Fixed Deposits are capital-preservation instruments. No personalized tax, legal, or guaranteed return advice is provided; 
                    final decisions rest with the user. WealthVision India acts in an advisory capacity only.
                  </p>
                </div>
              </section>
            )}
          </div>
        )}
      </main>

      <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 text-center space-y-6">
          <div className="flex justify-center space-x-6 text-sm font-medium">
            <a href="#" className="hover:text-white transition">Privacy Policy</a>
            <a href="#" className="hover:text-white transition">Disclosure</a>
            <a href="#" className="hover:text-white transition">Terms of Service</a>
            <a href="#" className="hover:text-white transition">Compliance</a>
          </div>
          <p className="text-xs">© 2024 WealthVision India. All Rights Reserved. Member of AMFI & IRDAI Regulatory Boards.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
