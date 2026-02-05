
import React, { useState } from 'react';
import { BookingSystem } from './components/BookingSystem';
import { CodeSnippet } from './components/CodeSnippet';
import { InfoPanel } from './components/InfoPanel';
import { Terminal, Code2, HelpCircle } from 'lucide-react';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'playground' | 'code' | 'docs'>('playground');

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-indigo-700 text-white p-6 shadow-lg">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-white/20 p-2 rounded-lg">
              <Code2 className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">n8n Logic Studio</h1>
              <p className="text-indigo-100 text-sm">Appointment Booking Generator</p>
            </div>
          </div>
          
          <nav className="flex bg-indigo-800 rounded-full p-1 border border-indigo-600">
            <button 
              onClick={() => setActiveTab('playground')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${activeTab === 'playground' ? 'bg-white text-indigo-700 shadow-md' : 'text-indigo-200 hover:text-white'}`}
            >
              Playground
            </button>
            <button 
              onClick={() => setActiveTab('code')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${activeTab === 'code' ? 'bg-white text-indigo-700 shadow-md' : 'text-indigo-200 hover:text-white'}`}
            >
              Get n8n Code
            </button>
            <button 
              onClick={() => setActiveTab('docs')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${activeTab === 'docs' ? 'bg-white text-indigo-700 shadow-md' : 'text-indigo-200 hover:text-white'}`}
            >
              Setup Guide
            </button>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-6xl w-full mx-auto p-4 md:p-8">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 min-h-[600px] overflow-hidden flex flex-col">
          {activeTab === 'playground' && <BookingSystem />}
          {activeTab === 'code' && <CodeSnippet />}
          {activeTab === 'docs' && <InfoPanel />}
        </div>
      </main>

      {/* Footer */}
      <footer className="p-6 text-center text-slate-500 text-sm border-t border-slate-200">
        Built for n8n power users. AI-powered logic simulation by Gemini 3.
      </footer>
    </div>
  );
};

export default App;
