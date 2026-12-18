import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { api } from '../services/api';
import {
  Bot,
  Send,
  Sparkles,
  AlertTriangle,
  User,
  ShieldCheck,
  RefreshCw,
  HelpCircle,
} from 'lucide-react';

interface ChatMessage {
  sender: 'user' | 'assistant';
  text: string;
  time: string;
}

const QUICK_PROMPTS = [
  "When is Max's rabies booster due and why is it legally required?",
  "What is the first aid protocol for an animal scratch before seeing a doctor?",
  "What are subtle behavioral warning signs of rabies or distemper?",
  "What diet and daily exercise is optimal for a 3-year-old Golden Retriever?",
];

export const AiAssistantPage: React.FC = () => {
  const { selectedPet, vaccinations } = useApp();
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      sender: 'assistant',
      text: `Hello! I am your Petverse Preventive Care & Record Assistant. I can answer questions regarding vaccination schedules, general wellness, preventive care, and emergency protocols for ${
        selectedPet?.name || 'your pet'
      }.\n\n*Important Medical Notice:* Petverse provides informational guidance and does not provide medical diagnosis. In case of animal bites or acute illness, always consult a licensed doctor or emergency veterinarian promptly.`,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSend = async (userText: string) => {
    if (!userText.trim() || loading) return;

    const newMsg: ChatMessage = {
      sender: 'user',
      text: userText,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, newMsg]);
    setInput('');
    setLoading(true);

    try {
      // Provide pet context
      const petContext = selectedPet
        ? `Pet Name: ${selectedPet.name}, Species: ${selectedPet.species}, Breed: ${selectedPet.breed}, Age: ${selectedPet.age_display}, Weight: ${selectedPet.weight_kg}kg, Care Score: ${selectedPet.care_score}/100.`
        : undefined;

      const response = await api.chatWithAI(userText, petContext);

      setMessages((prev) => [
        ...prev,
        {
          sender: 'assistant',
          text: response.text,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } catch (err: any) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        {
          sender: 'assistant',
          text: 'I encountered an issue connecting to the Petverse AI service. Please verify your connection or try again shortly.',
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <div className="inline-flex items-center space-x-1.5 text-emerald-600 font-bold text-xs uppercase tracking-wider mb-1">
            <Sparkles className="w-4 h-4" />
            <span>AI Preventive Care Assistant</span>
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            Pet Health & Vaccination Counselor
          </h1>
          <p className="text-xs text-slate-500">
            Assisting with health schedules for {selectedPet?.name || 'your registered pets'}.
          </p>
        </div>

        <div className="flex items-center space-x-2 text-xs text-slate-500 bg-slate-100 px-3 py-1.5 rounded-xl">
          <Bot className="w-4 h-4 text-emerald-600" />
          <span>Powered by Gemini 2.5</span>
        </div>
      </div>

      {/* Mandatory Safety Notice */}
      <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-xs space-y-1 text-amber-900">
        <div className="flex items-center space-x-1.5 font-bold">
          <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
          <span>Mandatory Clinical & Public Health Disclaimer</span>
        </div>
        <p className="text-amber-800 leading-relaxed">
          Petverse provides informational guidance and preventive pet care recommendations. It does not provide medical
          diagnosis. Animal bites and scratches can require urgent medical assessment. Seek medical care promptly and
          follow advice from qualified healthcare professionals.
        </p>
      </div>

      {/* Quick Prompts */}
      <div className="space-y-1.5">
        <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Suggested Questions:</span>
        <div className="flex flex-wrap gap-2">
          {QUICK_PROMPTS.map((q, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(q)}
              className="text-left text-xs bg-white hover:bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-700 transition-colors shadow-2xs"
            >
              "{q}"
            </button>
          ))}
        </div>
      </div>

      {/* Chat Messages Container */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-xs overflow-hidden flex flex-col h-[500px]">
        <div className="flex-1 p-6 overflow-y-auto space-y-4">
          {messages.map((m, idx) => {
            const isUser = m.sender === 'user';
            return (
              <div key={idx} className={`flex items-start space-x-3 ${isUser ? 'flex-row-reverse space-x-reverse' : ''}`}>
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                    isUser ? 'bg-slate-900 text-white' : 'bg-emerald-600 text-white'
                  }`}
                >
                  {isUser ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                </div>

                <div
                  className={`max-w-xl rounded-2xl p-4 text-xs leading-relaxed space-y-1 shadow-2xs ${
                    isUser
                      ? 'bg-emerald-600 text-white rounded-tr-none'
                      : 'bg-slate-50 text-slate-800 rounded-tl-none border border-slate-100'
                  }`}
                >
                  <p className="whitespace-pre-line">{m.text}</p>
                  <span
                    className={`block text-[10px] text-right ${isUser ? 'text-emerald-200' : 'text-slate-400'}`}
                  >
                    {m.time}
                  </span>
                </div>
              </div>
            );
          })}

          {loading && (
            <div className="flex items-center space-x-3 text-xs text-slate-500 italic">
              <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center animate-spin">
                <RefreshCw className="w-4 h-4" />
              </div>
              <span>Consulting Petverse clinical veterinary knowledge base...</span>
            </div>
          )}
        </div>

        {/* Input Bar */}
        <div className="p-4 bg-slate-50 border-t border-slate-100">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend(input);
            }}
            className="flex items-center space-x-2"
          >
            <input
              type="text"
              placeholder="Ask about vaccination schedules, symptoms, diet, travel requirements..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-xs text-slate-800 focus:outline-none focus:border-emerald-500"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white rounded-xl text-xs font-bold shadow-xs transition-colors flex items-center space-x-1.5"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Send</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
