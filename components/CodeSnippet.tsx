
import React, { useState } from 'react';
import { Copy, Check, Terminal } from 'lucide-react';

const CODE = `/**
 * Appointment Validation Logic for n8n Code Node
 * Input: Expects a field 'dateTime' string (ISO or Natural Language)
 * Output: { status, message }
 */

// 1. Configuration
const BUSINESS_HOURS = { start: 9, end: 18 }; // GST (UTC+4)
const GST_OFFSET = 4;

// Mocked booked slots (In reality, fetch these from Google Calendar or DB)
const bookedSlots = [
  { start: '2025-05-15T10:00:00.000Z', end: '2025-05-15T11:00:00.000Z' },
  { start: '2025-05-16T14:30:00.000Z', end: '2025-05-16T15:30:00.000Z' }
];

// 2. Main Logic Function
const results = items.map(item => {
  const inputStr = item.json.dateTime;
  const requestedDate = new Date(inputStr);

  if (isNaN(requestedDate.getTime())) {
    return {
      json: {
        status: 'error',
        message: 'Invalid date format provided.'
      }
    };
  }

  // Calculate GST Hour
  // If your server is in UTC, add 4 hours to check GST time
  const utcHour = requestedDate.getUTCHours();
  const gstHour = (utcHour + GST_OFFSET) % 24;

  const isBusinessHours = gstHour >= BUSINESS_HOURS.start && gstHour < BUSINESS_HOURS.end;
  
  const isConflict = bookedSlots.some(slot => {
    const sStart = new Date(slot.start);
    const sEnd = new Date(slot.end);
    return requestedDate >= sStart && requestedDate < sEnd;
  });

  if (!isBusinessHours) {
    return {
      json: {
        status: 'closed',
        message: 'Request is outside business hours (09:00 - 18:00 GST).'
      }
    };
  }

  if (isConflict) {
    return {
      json: {
        status: 'unavailable',
        message: 'The requested time slot is already booked.'
      }
    };
  }

  return {
    json: {
      status: 'confirmed',
      message: 'Meeting confirmed!',
      timestamp: requestedDate.toISOString()
    }
  };
});

return results;`;

export const CodeSnippet: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(CODE);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="p-8 flex flex-col h-full bg-slate-900">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-xl font-bold text-white">n8n Code Node Snippet</h2>
          <p className="text-slate-400 text-sm">Copy and paste this directly into an n8n Code Node.</p>
        </div>
        <button
          onClick={copyToClipboard}
          className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
        >
          {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
          {copied ? 'Copied!' : 'Copy Code'}
        </button>
      </div>

      <div className="flex-1 overflow-auto rounded-xl bg-slate-950 border border-slate-800 shadow-2xl p-6">
        <pre className="font-mono text-sm text-indigo-300 leading-relaxed">
          {CODE}
        </pre>
      </div>
      
      <div className="mt-6 flex items-start gap-3 text-slate-400 bg-slate-800/50 p-4 rounded-xl border border-slate-700">
        <Terminal className="w-5 h-5 mt-1 shrink-0 text-amber-500" />
        <p className="text-xs italic">
          Note: This code assumes the input node provides a field called <code className="text-indigo-400">dateTime</code>. 
          Modify the <code className="text-indigo-400">bookedSlots</code> array to fetch from your database or Google Calendar.
        </p>
      </div>
    </div>
  );
};
