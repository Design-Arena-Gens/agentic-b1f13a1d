import { useState } from 'react';
import api from '../lib/api';

export default function Chatbot() {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<{role:'user'|'bot', text:string}[]>([]);

  async function send() {
    if (!input.trim()) return;
    const text = input.trim();
    setMessages((m)=>[...m, {role:'user', text}]);
    setInput('');
    const res = await api.post('/chat', { message: text });
    setMessages((m)=>[...m, {role:'user', text}, {role:'bot', text: res.data.reply}]);
  }

  return (
    <div className="max-w-2xl mx-auto card p-6">
      <h1 className="text-2xl font-serif text-green-800">Ayurvedic Chatbot</h1>
      <div className="mt-4 h-80 overflow-y-auto space-y-2 border border-beige-200 rounded-lg p-3 bg-white">
        {messages.map((m, idx)=> (
          <div key={idx} className={`p-2 rounded ${m.role==='user'?'bg-beige-100 text-brown-900 self-end':'bg-green-50 text-green-800'}`}>{m.text}</div>
        ))}
      </div>
      <div className="mt-3 flex gap-2">
        <input className="flex-1 border border-beige-200 rounded-lg p-2" value={input} onChange={(e)=>setInput(e.target.value)} placeholder="Ask about foods for diabetes, colds, digestion..." />
        <button className="btn-primary" onClick={send}>Send</button>
      </div>
    </div>
  );
}
