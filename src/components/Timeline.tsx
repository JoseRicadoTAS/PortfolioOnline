'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, ArrowUpRight, TrendingUp } from 'lucide-react';

interface TimelineEvent {
  year: string;
  role: string;
  company?: string;
  description: string;
}

const events: TimelineEvent[] = [
  {
    year: '2021',
    role: 'Vendedor de Comércio Varejista',
    description: 'Atuação direta com clientes, desenvolvimento de inteligência comercial, adaptabilidade rápida e comunicação persuasiva no início da jornada profissional.',
  },
  {
    year: '2023',
    role: 'Gestor de Transportes',
    description: 'Coordenação logística básica, controle de fluxos operacionais, otimização de rotas e primeira interface analítica com tomadas de decisões rápidas baseadas em cenários dinâmicos.',
  },
  {
    year: '2024',
    role: 'Auxiliar Administrativo',
    description: 'Entrada formal no ambiente corporativo estruturado. Gestão de dados em sistemas integrados, geração de relatórios operacionais detalhados e atendimento direto ao usuário final.',
  },
  {
    year: '2024',
    role: 'Estagiário de TI',
    company: 'BROBOT TECNOLOGIA LTDA',
    description: 'Transição estratégica de carreira focada em tecnologia. Atuação na implantação de plataformas de CRM, treinamento operacional de usuários, levantamento de requisitos de sistemas e suporte técnico qualificado.',
  },
  {
    year: '2025',
    role: 'Analista de Sistemas Pleno',
    company: 'BROBOT TECNOLOGIA LTDA',
    description: 'Ascensão para a responsabilidade plena. Desenvolvimento de fluxos de automação, monitoramento crítico da integridade de mais de 100 robôs em produção, liderança operacional de suporte técnico e engenharia de QA manual e automatizada.',
  },
];

export default function Timeline() {
  return (
    <div className="relative border-l-2 border-[#1e2640] ml-4 md:ml-6 space-y-12 py-4">
      {events.map((event, index) => {
        const isLatest = index === events.length - 1;
        return (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="relative pl-8 group"
          >
            {/* Timeline dot */}
            <div className={`absolute -left-[9px] top-1.5 w-4 h-4 rounded-full border-2 transition-all duration-300 ${
              isLatest 
                ? 'bg-[#00f2fe] border-[#00f2fe] scale-125 shadow-[0_0_10px_#00f2fe]' 
                : 'bg-[#070a13] border-[#1e2640] group-hover:border-[#00f2fe]'
            }`} />

            {/* Event Content */}
            <div className={`p-6 rounded-xl border transition-all duration-300 ${
              isLatest 
                ? 'bg-[#0f1322]/80 border-[#00f2fe]/40 shadow-[0_4px_20px_rgba(0,242,254,0.08)]' 
                : 'bg-[#0f1322]/40 border-[#1e2640] hover:border-[#1e2640]/80'
            }`}>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <span className={`text-sm font-bold tracking-wider px-3 py-1 rounded-full ${
                  isLatest ? 'bg-[#00f2fe]/15 text-[#00f2fe]' : 'bg-[#1e2640]/50 text-gray-400'
                }`}>
                  {event.year}
                </span>
                {isLatest && (
                  <span className="flex items-center gap-1 text-xs text-[#00f2fe] font-medium bg-[#00f2fe]/10 px-2.5 py-0.5 rounded-full">
                    <TrendingUp size={12} />
                    Foco Atual
                  </span>
                )}
              </div>

              <h3 className={`text-lg font-semibold ${isLatest ? 'text-white' : 'text-gray-200'}`}>
                {event.role}
              </h3>
              
              {event.company && (
                <p className="text-sm font-medium text-gray-400 mt-0.5 flex items-center gap-1.5">
                  <Briefcase size={14} className="text-[#4facfe]" />
                  {event.company}
                </p>
              )}

              <p className="text-sm text-gray-400 mt-3 leading-relaxed">
                {event.description}
              </p>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
