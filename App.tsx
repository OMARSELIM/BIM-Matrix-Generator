import React, { useState } from 'react';
import InputForm from './components/InputForm';
import MatrixDisplay from './components/MatrixDisplay';
import { generateBIMMatrices } from './services/geminiService';
import { FormData, GeneratedMatrices } from './types';

const App: React.FC = () => {
  const [matrices, setMatrices] = useState<GeneratedMatrices | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFormSubmit = async (data: FormData) => {
    setLoading(true);
    setError(null);
    try {
      const result = await generateBIMMatrices(data);
      setMatrices(result);
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred while generating the matrix.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-900">
      
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
             <div className="bg-blue-600 p-1.5 rounded-lg">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
             </div>
             <h1 className="text-xl font-bold tracking-tight text-slate-800">
               BIM <span className="text-blue-600">Responsibility</span> Generator
             </h1>
          </div>
          <div className="text-sm text-gray-500 hidden sm:block">
            Powered by Gemini 2.0 Flash
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-full">
          
          {/* Left Sidebar: Controls */}
          <div className="lg:col-span-4 xl:col-span-3">
             <InputForm onSubmit={handleFormSubmit} isLoading={loading} />
             
             <div className="mt-6 bg-blue-50 border border-blue-100 rounded-xl p-4 text-sm text-blue-800">
                <h3 className="font-bold mb-2 flex items-center gap-1">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                  </svg>
                  How it works
                </h3>
                <p className="opacity-90 mb-2">
                  1. Define your project details.<br/>
                  2. Select your team structure.<br/>
                  3. AI generates a compliant RACI & Ownership matrix instantly.
                </p>
                <p className="opacity-75 text-xs mt-2">
                  Compliant with ISO 19650 principles.
                </p>
             </div>
          </div>

          {/* Right Area: Results */}
          <div className="lg:col-span-8 xl:col-span-9 h-full min-h-[500px]">
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6 flex items-start gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div>
                  <h4 className="font-bold">Generation Failed</h4>
                  <p>{error}</p>
                </div>
              </div>
            )}

            {!matrices && !loading && !error && (
              <div className="h-full flex flex-col items-center justify-center text-center p-12 bg-white rounded-xl border-2 border-dashed border-gray-300 text-gray-400">
                <div className="bg-gray-50 p-6 rounded-full mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <h3 className="text-xl font-medium text-slate-700 mb-2">Ready to Generate</h3>
                <p className="max-w-md">Enter your project parameters on the left to create a customized BIM Responsibility Matrix.</p>
              </div>
            )}

            {matrices && (
              <MatrixDisplay data={matrices} />
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
