
import React from 'react';
import { HelpCircle, ChevronRight, Server, MessageSquare, Zap } from 'lucide-react';

export const InfoPanel: React.FC = () => {
  return (
    <div className="p-8 space-y-8 max-w-4xl mx-auto">
      <section>
        <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
          <HelpCircle className="text-indigo-500" />
          n8n Integration Guide
        </h2>
        <p className="text-slate-600 leading-relaxed">
          This logic is designed to sit between your WhatsApp trigger and your CRM/Calendar integration.
          Follow these steps to plug it into your n8n workflow.
        </p>
      </section>

      <div className="grid gap-6">
        <div className="flex gap-4 p-6 bg-slate-50 rounded-2xl border border-slate-100">
          <div className="bg-indigo-100 text-indigo-600 p-3 rounded-xl h-fit">
            <MessageSquare className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-lg">1. Trigger & Parsing</h3>
            <p className="text-slate-600 text-sm mt-1">
              Connect your WhatsApp Trigger (e.g., Twilio or Vonage). For best results, use an AI Agent node (Gemini or OpenAI) before the code node to convert natural language ("tomorrow morning") into a standard ISO timestamp.
            </p>
          </div>
        </div>

        <div className="flex gap-4 p-6 bg-slate-50 rounded-2xl border border-slate-100">
          <div className="bg-indigo-100 text-indigo-600 p-3 rounded-xl h-fit">
            <Server className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-lg">2. Add Code Node</h3>
            <p className="text-slate-600 text-sm mt-1">
              Add a "Code" node and paste the snippet from the "Get n8n Code" tab. Ensure your input data has a field named <code className="text-indigo-600 bg-white px-1 border rounded">dateTime</code>.
            </p>
          </div>
        </div>

        <div className="flex gap-4 p-6 bg-slate-50 rounded-2xl border border-slate-100">
          <div className="bg-indigo-100 text-indigo-600 p-3 rounded-xl h-fit">
            <Zap className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-lg">3. Switch & Respond</h3>
            <p className="text-slate-600 text-sm mt-1">
              Use a "Switch" node after the Code node to check <code className="text-indigo-600 bg-white px-1 border rounded">status</code>. 
              If 'confirmed', create the calendar event. If 'unavailable' or 'closed', send a polite WhatsApp reply asking for a different time.
            </p>
          </div>
        </div>
      </div>

      <div className="bg-amber-50 p-6 rounded-2xl border border-amber-100">
        <h4 className="font-bold text-amber-800 mb-2">Pro Tip: Handling Timezones</h4>
        <p className="text-amber-700 text-sm leading-relaxed">
          n8n servers usually run in UTC. Our snippet uses UTC offsets to validate GST (Dubai). 
          If you use <code className="text-amber-900 bg-amber-100/50 px-1 rounded">moment.js</code> or <code className="text-amber-900 bg-amber-100/50 px-1 rounded">date-fns</code> in n8n, you must set the <code className="text-amber-900">NODE_FUNCTION_EXTERNAL_MODULES</code> environment variable to include them.
        </p>
      </div>
    </div>
  );
};
