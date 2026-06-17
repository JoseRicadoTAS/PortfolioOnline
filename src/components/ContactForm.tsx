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
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Contact Information */}
      <div className="lg:col-span-5 space-y-6">
        <div>
          <h3 className="text-xl font-bold text-white mb-2">Vamos construir algo incrível juntos</h3>
          <p className="text-sm text-gray-400 leading-relaxed">
            Entre em contato para discutir oportunidades de automações, projetos de web scraping, auditoria de QA ou desenvolvimento web. Responderei o mais rápido possível.
          </p>
        </div>

        <div className="space-y-4">
          <div className="flex items-center gap-4 p-4 rounded-xl bg-[#0f1322] border border-[#1e2640] hover:border-[#00f2fe]/30 transition-all duration-300">
            <div className="p-3 bg-[#1e2640]/50 text-[#00f2fe] rounded-lg">
              <Mail size={20} />
            </div>
            <div>
              <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider">E-mail</p>
              <a href="mailto:ojosericardo765@gmail.com" className="text-sm font-medium text-white hover:text-[#00f2fe] transition-colors">
                ojosericardo765@gmail.com
              </a>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 rounded-xl bg-[#0f1322] border border-[#1e2640] hover:border-[#00f2fe]/30 transition-all duration-300">
            <div className="p-3 bg-[#1e2640]/50 text-[#00f2fe] rounded-lg">
              <Phone size={20} />
            </div>
            <div>
              <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider">Telefone / WhatsApp</p>
              <a href="https://wa.me/5518996545070" target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-white hover:text-[#00f2fe] transition-colors">
                +55 (18) 99654-5070
              </a>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 rounded-xl bg-[#0f1322] border border-[#1e2640] hover:border-[#00f2fe]/30 transition-all duration-300">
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

      {/* Form Submission */}
      <div className="lg:col-span-7 bg-[#0f1322] border border-[#1e2640] rounded-2xl p-6 md:p-8 shadow-[0_10px_30px_rgba(0,0,0,0.2)]">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="name" className="text-xs font-semibold text-gray-300">Seu Nome</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full bg-[#070a13] border border-[#1e2640] rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-[#00f2fe] focus:ring-1 focus:ring-[#00f2fe] transition-all"
                placeholder="Ex: João Silva"
              />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="email" className="text-xs font-semibold text-gray-300">Seu E-mail</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full bg-[#070a13] border border-[#1e2640] rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-[#00f2fe] focus:ring-1 focus:ring-[#00f2fe] transition-all"
                placeholder="Ex: joao@email.com"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="subject" className="text-xs font-semibold text-gray-300">Assunto</label>
            <input
              type="text"
              id="subject"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              required
              className="w-full bg-[#070a13] border border-[#1e2640] rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-[#00f2fe] focus:ring-1 focus:ring-[#00f2fe] transition-all"
              placeholder="Ex: Oportunidade de Projeto / Vaga"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="message" className="text-xs font-semibold text-gray-300">Mensagem</label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              rows={4}
              className="w-full bg-[#070a13] border border-[#1e2640] rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-[#00f2fe] focus:ring-1 focus:ring-[#00f2fe] transition-all resize-none"
              placeholder="Descreva sua demanda ou projeto..."
            />
          </div>

          <button
            type="submit"
            disabled={status === 'loading'}
            className="w-full bg-gradient-to-r from-[#4facfe] to-[#00f2fe] text-slate-950 font-bold py-3.5 px-6 rounded-lg text-sm flex items-center justify-center gap-2 hover:opacity-90 active:scale-[0.98] transition-all cursor-pointer disabled:opacity-50"
          >
            {status === 'loading' ? (
              <span className="w-5 h-5 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                Enviar Mensagem
                <Send size={16} />
              </>
            )}
          </button>

          <AnimatePresence>
            {status === 'success' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-lg flex items-center gap-3 text-emerald-400 text-sm"
              >
                <CheckCircle2 size={18} />
                <span>Mensagem enviada com sucesso! Entrarei em contato em breve.</span>
              </motion.div>
            )}

            {status === 'error' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="p-4 bg-rose-500/10 border border-rose-500/30 rounded-lg flex items-center gap-3 text-rose-400 text-sm"
              >
                <AlertCircle size={18} />
                <span>Ocorreu um erro ao enviar. Tente novamente mais tarde.</span>
              </motion.div>
            )}
          </AnimatePresence>
        </form>
      </div>
    </div>
  );
}
