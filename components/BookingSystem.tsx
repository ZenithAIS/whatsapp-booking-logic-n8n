
import React, { useState } from 'react';
import { parseNaturalLanguageDate } from '../services/geminiService';
import { BookingResponse, BookedSlot } from '../types';
// Fix: Added Terminal to the imported icons from lucide-react
import { Calendar, Clock, AlertCircle, CheckCircle2, XCircle, Search, Terminal } from 'lucide-react';

const MOCK_BOOKED_SLOTS: BookedSlot[] = [
  { start: '2025-05-15T10:00:00.000Z', end: '2025-05-15T11:00:00.000Z' },
  { start: '2025-05-16T14:30:00.000Z', end: '2025-05-16T15:30:00.000Z' },
];

export const BookingSystem: React.FC = () => {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<BookingResponse | null>(null);

  const runLogic = async () => {
    if (!input.trim()) return;
    setLoading(true);
    setResult(null);

    try {
      // 1. AI Parse
      const parsed = await parseNaturalLanguageDate(input);
      const requestedDate = new Date(parsed.isoDate);
      
      // 2. Business Hours Check (GST: UTC+4)
      // Dubai/GST is 4 hours ahead of UTC.
      // 09:00 - 18:00 GST -> 05:00 - 14:00 UTC
      const hourUTC = requestedDate.getUTCHours();
      const isBusinessHours = (hourUTC >= 5 && hourUTC < 14);

      // 3. Conflict Check
      const isConflict = MOCK_BOOKED_SLOTS.some(slot => {
        const slotStart = new Date(slot.start);
        const slotEnd = new Date(slot.end);
        return requestedDate >= slotStart && requestedDate < slotEnd;
      });

      // 4. Construct Response
      let bookingResult: BookingResponse;
      if (!isBusinessHours) {
        bookingResult = {
          status: 'closed',
          message: `Our office is closed at this time (Business Hours: 09:00-18:00 GST). Parsed as: ${requestedDate.toLocaleString()}`,
          details: { parsedDate: parsed.isoDate, isBusinessHours, isConflict }
        };
      } else if (isConflict) {
        bookingResult = {
          status: 'unavailable',
          message: `Sorry, that slot is already booked.`,
          details: { parsedDate: parsed.isoDate, isBusinessHours, isConflict }
        };
      } else {
        bookingResult = {
          status: 'confirmed',
          message: `Great! We've reserved your meeting for ${requestedDate.toLocaleString()} GST.`,
          details: { parsedDate: parsed.isoDate, isBusinessHours, isConflict }
        };
      }
      setResult(bookingResult);
    } catch (err) {
      setResult({ status: 'error', message: 'Failed to process date. Please be more specific.' });
    } finally {
      setLoading(false);
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'confirmed': return <CheckCircle2 className="text-green-500" />;
      case 'unavailable': return <XCircle className="text-amber-500" />;
      case 'closed': return <Clock className="text-slate-400" />;
      default: return <AlertCircle className="text-red-500" />;
    }
  };

  return (
    <div className="flex-1 flex flex-col md:flex-row">
      {/* Simulation Controls */}
      <div className="w-full md:w-1/2 p-8 border-b md:border-b-0 md:border-r border-slate-100 flex flex-col bg-slate-50/30">
        <h2 className="text-xl font-semibold mb-2 flex items-center gap-2">
          <Search className="w-5 h-5 text-indigo-500" />
          Simulate Input
        </h2>
        <p className="text-sm text-slate-500 mb-6">Enter what a user might type in WhatsApp. Our AI will try to parse it.</p>
        
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">WhatsApp Message</label>
            <textarea
              className="w-full p-4 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all outline-none resize-none h-32"
              placeholder="e.g., Can we meet next Monday at 2 PM?"
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
          </div>
          
          <button
            onClick={runLogic}
            disabled={loading || !input.trim()}
            className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 text-white font-semibold py-3 px-6 rounded-xl shadow-sm transition-all flex items-center justify-center gap-2"
          >
            {loading ? (
              <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent" />
            ) : 'Run logic simulation'}
          </button>

          <div className="pt-4 space-y-2">
            <span className="text-xs font-semibold text-slate-400">Suggestions:</span>
            <div className="flex flex-wrap gap-2">
              {['Tomorrow at 10am', 'May 16 at 3pm', 'Next Friday at noon'].map((s) => (
                <button 
                  key={s} 
                  onClick={() => setInput(s)}
                  className="text-xs bg-white border border-slate-200 px-3 py-1.5 rounded-full hover:bg-indigo-50 hover:text-indigo-600 transition-colors"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Logic Results */}
      <div className="w-full md:w-1/2 p-8 flex flex-col bg-white">
        <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
          <Terminal className="w-5 h-5 text-indigo-500" />
          Simulation Output
        </h2>

        {result ? (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
            <div className={`p-6 rounded-2xl border-2 flex items-start gap-4 ${
              result.status === 'confirmed' ? 'bg-green-50 border-green-100' :
              result.status === 'unavailable' ? 'bg-amber-50 border-amber-100' :
              result.status === 'closed' ? 'bg-slate-50 border-slate-100' : 'bg-red-50 border-red-100'
            }`}>
              <div className="mt-1">{getStatusIcon(result.status)}</div>
              <div>
                <h3 className="font-bold text-lg capitalize">{result.status}</h3>
                <p className="text-slate-600 mt-1">{result.message}</p>
              </div>
            </div>

            <div className="bg-slate-900 rounded-2xl p-6 text-indigo-300 font-mono text-sm overflow-x-auto shadow-inner">
              <div className="flex justify-between items-center mb-4 pb-2 border-b border-white/10">
                <span className="text-white">JSON Result</span>
                <span className="text-[10px] bg-white/10 px-2 py-0.5 rounded text-white/50">output.json</span>
              </div>
              <pre>{JSON.stringify(result, null, 2)}</pre>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-slate-400 border-2 border-dashed border-slate-100 rounded-3xl">
            <Calendar className="w-12 h-12 mb-2 opacity-20" />
            <p className="text-sm">Run a simulation to see the output here</p>
          </div>
        )}
      </div>
    </div>
  );
};
