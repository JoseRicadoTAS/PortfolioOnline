'use client';

import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    try {
      // Usando FormSubmit.co para envio instantâneo e gratuito diretamente para o email informado
      const response = await fetch('https://formsubmit.co/ajax/ojosericardo765@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          _subject: formData.subject || 'Novo contato do Portfólio',
          message: formData.message,
        })
      });

      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <div className="max-w-xl mx-auto space-y-6">
      {/* Contact Information */}
      <div className="space-y-6">
        <div className="text-center">
          <h3 className="text-xl font-bold text-white mb-2">Vamos construir algo incrível juntos</h3>
          <p className="text-sm text-gray-400 leading-relaxed">
            Fique à vontade para me acionar diretamente através de qualquer um dos canais abaixo. Responderei o mais rápido possível.
          </p>
        </div>

        <div className="space-y-4">
          <a href="mailto:ojosericardo765@gmail.com" className="flex items-center gap-4 p-4 rounded-xl bg-[#0f1322] border border-[#1e2640] hover:border-[#00f2fe]/50 hover:bg-[#0f1322]/80 transition-all duration-300 group">
            <div className="p-3 bg-[#1e2640]/50 text-[#00f2fe] rounded-lg group-hover:bg-[#00f2fe]/10 transition-colors">
              <Mail size={20} />
            </div>
            <div>
              <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider">E-mail Direto</p>
              <span className="text-sm font-medium text-white group-hover:text-[#00f2fe] transition-colors">
                ojosericardo765@gmail.com
              </span>
            </div>
          </a>

          <a href="https://wa.me/5518996545070" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 rounded-xl bg-[#0f1322] border border-[#1e2640] hover:border-[#00f2fe]/50 hover:bg-[#0f1322]/80 transition-all duration-300 group">
            <div className="p-3 bg-[#1e2640]/50 text-[#00f2fe] rounded-lg group-hover:bg-[#00f2fe]/10 transition-colors">
              <Phone size={20} />
            </div>
            <div>
              <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider">Telefone / WhatsApp</p>
              <span className="text-sm font-medium text-white group-hover:text-[#00f2fe] transition-colors">
                +55 (18) 99654-5070
              </span>
            </div>
          </a>

          <div className="flex items-center gap-4 p-4 rounded-xl bg-[#0f1322] border border-[#1e2640] transition-all duration-300">
            <div className="p-3 bg-[#1e2640]/50 text-[#00f2fe] rounded-lg">
              <MapPin size={20} />
            </div>
            <div>
              <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider">Localização</p>
              <p className="text-sm font-medium text-white">Araras, SP - Brasil</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
