'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { 
  Download, 
  Mail, 
  Bot, 
  Code2, 
  Cpu, 
  Layers, 
  Terminal, 
  ExternalLink,
  Award,
  ArrowRight,
  Sparkles,
  ShieldCheck
} from 'lucide-react';
import Timeline from '@/components/Timeline';
import TechSkills from '@/components/TechSkills';
import ContactForm from '@/components/ContactForm';

// Estatísticas Rápidas
const stats = [
  { value: '+100', label: 'Robôs Monitorados', sub: 'Automações Ativas em Produção' },
  { value: '5', label: 'Profissionais Coordenados', sub: 'Liderança e Gestão Operacional' },
  { value: '3', label: 'Projetos Principais', sub: 'Sistemas Corporativos Críticos' },
  { value: '2+', label: 'Anos de Experiência', sub: 'Atuação na Área de Automação & TI' },
];

// Projetos do GitHub (Conforme print e descrição solicitada)
const projects = [
  {
    title: 'Painel de Saúde dos Robôs (PainelAdminSup_OP)',
    status: 'Private',
    type: 'Operações & Monitoramento',
    description: 'Painel corporativo e centralizado para monitoramento em tempo real da saúde operacional de mais de 100 robôs de captura de dados. Inclui gestão de tickets de falhas, retries automáticos, controle de onboarding e análise de logs.',
    features: ['Monitoramento de capturas', 'Controle de retries', 'Diagnóstico preventivo de falhas', 'Dashboards operacionais'],
    tech: ['TypeScript', 'React', 'FastAPI', 'Playwright', 'Docker'],
    github: 'https://github.com/JoseRicadoTAS/PainelAdminSup_OP',
  },
  {
    title: 'Sistema Financeiro Inteligente (TCC_Financeiro)',
    status: 'Private',
    type: 'Finanças & IA',
    description: 'Sistema completo de gestão financeira desenvolvido com arquitetura robusta. Apresenta análises inteligentes integradas a LLMs (Inteligência Artificial) para insights de fluxo de caixa e relatórios automatizados.',
    features: ['Login JWT & Segurança', 'Dashboard Analítico', 'Integração com IA / OpenAI', 'API REST Documentada'],
    tech: ['Python', 'FastAPI', 'PostgreSQL', 'TypeScript', 'React'],
    github: 'https://github.com/JoseRicadoTAS/TCC_Financeiro',
  },
  {
    title: 'Automação de Enriquecimento de Placas (enriquecedor_placas)',
    status: 'Private',
    type: 'Data & Scraping',
    description: 'Script e serviço de alta performance especializado em Web Scraping automatizado para enriquecimento de base de dados veiculares de forma concorrente e resiliente contra bloqueios.',
    features: ['Execução concorrente', 'Desvios de Captchas', 'Validação de APIs públicas', 'Armazenamento otimizado'],
    tech: ['Python', 'Selenium', 'BeautifulSoup', 'Requests'],
    github: 'https://github.com/JoseRicadoTAS/enriquecedor_placas',
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[#070a13] text-gray-200">
      
      {/* Header / Nav */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-[#070a13]/70 border-b border-[#1e2640] px-4 lg:px-8 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-[#00f2fe] animate-pulse" />
            <span className="font-mono text-sm font-semibold tracking-wider text-white">JOSE_RICARDO.LOG()</span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-400">
            <a href="#about" className="hover:text-[#00f2fe] transition-colors">Sobre</a>
            <a href="#evolution" className="hover:text-[#00f2fe] transition-colors">Evolução</a>
            <a href="#skills" className="hover:text-[#00f2fe] transition-colors">Habilidades</a>
            <a href="#projects" className="hover:text-[#00f2fe] transition-colors">Projetos</a>
            <a href="#contact" className="hover:text-[#00f2fe] transition-colors">Contato</a>
          </nav>
          <div>
            <a 
              href="/CurriculoJoseRicardo.pdf" 
              download 
              className="inline-flex items-center gap-2 bg-[#1e2640]/80 hover:bg-[#1e2640] border border-[#00f2fe]/30 hover:border-[#00f2fe]/80 text-[#00f2fe] text-xs font-bold px-4 py-2 rounded-lg transition-all"
            >
              <Download size={14} />
              <span>Currículo PDF</span>
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="about" className="relative pt-12 pb-20 px-4 lg:px-8 max-w-7xl mx-auto overflow-hidden">
        {/* Glow effect backgrounds */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-r from-[#4facfe]/10 to-[#00f2fe]/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          
          {/* Avatar and Visual Side */}
          <div className="lg:col-span-4 flex flex-col items-center justify-center">
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="relative p-2 rounded-full border border-[#1e2640] bg-[#0f1322] shadow-[0_0_40px_rgba(0,242,254,0.1)] group"
            >
              <div className="w-48 h-48 rounded-full overflow-hidden relative border-2 border-[#00f2fe]/40 group-hover:border-[#00f2fe] transition-colors duration-300 bg-[#1e2640]">
                {/* Usando o avatar do Github público de forma nativa ou um SVG abstrato premium caso não carregue */}
                <Image 
                  src="https://github.com/JoseRicadoTAS.png" 
                  alt="José Ricardo"
                  fill
                  sizes="(max-width: 768px) 100vw, 192px"
                  priority
                  className="object-cover"
                  unoptimized
                />
              </div>
              
              {/* Badge Pleno */}
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-gradient-to-r from-[#4facfe] to-[#00f2fe] text-slate-950 font-bold text-xs px-3.5 py-1 rounded-full shadow-md flex items-center gap-1">
                <ShieldCheck size={12} />
                <span>PLENO</span>
              </div>
            </motion.div>
          </div>

          {/* Intro Information */}
          <div className="lg:col-span-8 space-y-6 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="space-y-2"
            >
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#1e2640]/60 border border-[#1e2640] text-xs font-semibold text-[#00f2fe]">
                <Sparkles size={12} className="animate-spin-slow" />
                <span>Disponível para Projetos & Soluções</span>
              </div>
              <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">
                José Ricardo Toledo Araújo Silva
              </h1>
              <p className="text-lg md:text-xl font-bold bg-gradient-to-r from-[#4facfe] to-[#00f2fe] bg-clip-text text-transparent">
                Analista de Sistemas Pleno
              </p>
              <p className="text-xs md:text-sm font-semibold tracking-wider text-gray-400 uppercase mt-1">
                Automação • QA • Python • Web Scraping • Liderança Operacional
              </p>
            </motion.div>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-sm md:text-base text-gray-400 leading-relaxed max-w-3xl"
            >
              Analista de Sistemas Pleno com experiência robusta em automação de processos ponta a ponta, desenvolvimento de Web Scraping complexo, engenharia de QA, monitoramento de ambientes produtivos de larga escala e liderança operacional de equipes de suporte. Especialista em otimização de fluxos, análise detalhada de logs para investigação de falhas e integração estratégica de ferramentas baseadas em Inteligência Artificial Generativa para otimizar fluxos de desenvolvimento.
            </motion.p>

            {/* Call to Actions */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex flex-wrap justify-center lg:justify-start gap-4"
            >
              <a 
                href="#contact"
                className="bg-gradient-to-r from-[#4facfe] to-[#00f2fe] text-slate-950 font-bold px-6 py-3 rounded-lg text-sm transition-all hover:opacity-90 active:scale-95 cursor-pointer shadow-lg shadow-[#00f2fe]/10"
              >
                Entrar em Contato
              </a>
              <a 
                href="/CurriculoJoseRicardo.pdf" 
                download
                className="bg-[#0f1322] border border-[#1e2640] hover:border-[#00f2fe]/50 text-white font-semibold px-6 py-3 rounded-lg text-sm transition-all flex items-center gap-2"
              >
                <Download size={16} />
                Baixar Currículo
              </a>
            </motion.div>
          </div>

        </div>
      </section>

      {/* Stats Cards Section */}
      <section className="px-4 lg:px-8 py-10 border-y border-[#1e2640] bg-[#0f1322]/20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="p-5 bg-[#0f1322] border border-[#1e2640] rounded-xl text-center hover:border-[#00f2fe]/30 transition-all duration-300"
              >
                <h3 className="text-2xl md:text-4xl font-extrabold text-[#00f2fe] text-neon-glow">
                  {stat.value}
                </h3>
                <p className="text-xs md:text-sm font-bold text-white mt-1.5">{stat.label}</p>
                <p className="text-[10px] md:text-xs text-gray-400 mt-1">{stat.sub}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trajectory / Evolution and Experience */}
      <section id="evolution" className="px-4 lg:px-8 py-20 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Timeline Evolution */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <div className="text-xs font-bold text-[#00f2fe] tracking-wider uppercase mb-1">Trajetória</div>
              <h2 className="text-2xl md:text-3xl font-extrabold text-white">Evolução de Carreira</h2>
            </div>
            
            <p className="text-sm text-gray-400 leading-relaxed">
              Minha transição para a tecnologia destaca uma forte veia autodidata, rápida adaptabilidade e resiliência. Saindo do setor varejista e logístico para me consolidar como Analista Pleno, demonstro capacidade contínua de entrega e domínio de arquiteturas de sistemas e automações robustas.
            </p>

            <div className="p-5 rounded-xl bg-[#0f1322]/50 border border-[#1e2640] space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#4facfe]">Diferenciais</h4>
              <ul className="space-y-2 text-xs md:text-sm text-gray-300">
                <li className="flex items-start gap-2">
                  <span className="text-[#00f2fe] mt-0.5">•</span>
                  <span><strong>Foco em Automação:</strong> Visão voltada à otimização e eficiência operacional.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#00f2fe] mt-0.5">•</span>
                  <span><strong>Liderança Emergente:</strong> Coordenação e suporte de fluxos e equipes sob pressão.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#00f2fe] mt-0.5">•</span>
                  <span><strong>Espírito Inovador:</strong> Integração de IA e novas linguagens com agilidade.</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Timeline Visual Component */}
          <div className="lg:col-span-7">
            <Timeline />
          </div>

        </div>
      </section>

      {/* Work Experience Section */}
      <section className="px-4 lg:px-8 py-20 border-t border-[#1e2640] bg-[#0f1322]/10">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="text-center max-w-xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-extrabold text-white">Experiência Profissional</h2>
            <p className="text-xs md:text-sm text-gray-400 mt-2">Empresas e contribuições reais ao longo do meu desenvolvimento de carreira.</p>
          </div>

          <div className="space-y-6">
            
            {/* Brobot Pleno */}
            <div className="p-6 md:p-8 bg-[#0f1322] border border-[#1e2640] rounded-2xl space-y-4 hover:border-[#00f2fe]/20 transition-all duration-300">
              <div className="flex flex-wrap justify-between items-start gap-4">
                <div>
                  <h3 className="text-lg md:text-xl font-bold text-white">Analista de Sistemas Pleno</h3>
                  <p className="text-sm font-semibold text-[#00f2fe]">BROBOT TECNOLOGIA LTDA • 2025 - Presente</p>
                </div>
                <span className="bg-[#00f2fe]/10 text-[#00f2fe] text-xs font-bold px-3 py-1 rounded-full border border-[#00f2fe]/20">TI & Automação</span>
              </div>
              <ul className="space-y-2 text-xs md:text-sm text-gray-400 list-disc list-inside">
                <li>Mapeamento estruturado de sistemas legados e modernos e modelagem de fluxos de navegação.</li>
                <li>Definição técnica de requisitos e arquiteturas para automação de processos (RPA).</li>
                <li>Monitoramento crítico de infraestrutura operando com mais de 100 robôs em tempo real.</li>
                <li>Investigação proativa de falhas de concorrência e análise profunda de logs e auditorias.</li>
                <li>Garantia de qualidade (QA) com abordagens de testes manuais e automatizados e validações de APIs rest.</li>
                <li>Otimização contínua de performance e redução de consumo e custos operacionais de recursos cloud.</li>
                <li>Liderança operacional de equipe de suporte e resolução de conflitos técnicos na ausência do supervisor.</li>
              </ul>
            </div>

            {/* Brobot Estágio */}
            <div className="p-6 md:p-8 bg-[#0f1322]/60 border border-[#1e2640] rounded-2xl space-y-4">
              <div className="flex flex-wrap justify-between items-start gap-4">
                <div>
                  <h3 className="text-lg md:text-xl font-bold text-white">Estagiário de TI</h3>
                  <p className="text-sm font-semibold text-gray-400">BROBOT TECNOLOGIA LTDA • 2024 - 2025</p>
                </div>
                <span className="bg-[#1e2640] text-gray-300 text-xs font-bold px-3 py-1 rounded-full">Estágio</span>
              </div>
              <ul className="space-y-2 text-xs md:text-sm text-gray-400 list-disc list-inside">
                <li>Apoio direto na implantação, parametrização e customização de ferramentas de CRM.</li>
                <li>Treinamento de usuários operacionais internos e externos na utilização das ferramentas e processos.</li>
                <li>Suporte técnico aos times internos, solucionando bugs de hardware, software e redes básicas.</li>
                <li>Levantamento de requisitos de TI para novos módulos e apoio no desenho de robôs de automação simples.</li>
              </ul>
            </div>

            {/* Transcordeiro */}
            <div className="p-6 md:p-8 bg-[#0f1322]/40 border border-[#1e2640] rounded-2xl space-y-4">
              <div className="flex flex-wrap justify-between items-start gap-4">
                <div>
                  <h3 className="text-lg md:text-xl font-bold text-white">Auxiliar Administrativo</h3>
                  <p className="text-sm font-semibold text-gray-400">TRANSCORDEIRO LTDA • 2024</p>
                </div>
                <span className="bg-[#1e2640] text-gray-300 text-xs font-bold px-3 py-1 rounded-full">Administrativo</span>
              </div>
              <ul className="space-y-2 text-xs md:text-sm text-gray-400 list-disc list-inside">
                <li>Gestão e controle de informações internas inseridas nos sistemas de controle logístico da empresa.</li>
                <li>Produção e automatização de relatórios operacionais periódicos para auxílio da gerência.</li>
                <li>Atendimento a usuários, suporte às filiais e acompanhamento de chamados e conformidade de fluxos.</li>
              </ul>
            </div>

          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="px-4 lg:px-8 py-20 border-t border-[#1e2640] max-w-7xl mx-auto">
        <div className="space-y-12">
          <div className="text-center max-w-xl mx-auto">
            <div className="text-xs font-bold text-[#00f2fe] tracking-wider uppercase mb-1">Tecnologias</div>
            <h2 className="text-2xl md:text-3xl font-extrabold text-white">Habilidades Técnicas & Ferramentas</h2>
            <p className="text-xs md:text-sm text-gray-400 mt-2">Visão geral do nível de proficiência e domínio tecnológico aplicados em soluções reais.</p>
          </div>

          <TechSkills />
        </div>
      </section>

      {/* Projects Grid Section (Featured Projects & Github) */}
      <section id="projects" className="px-4 lg:px-8 py-20 border-t border-[#1e2640] bg-[#0f1322]/10">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="flex flex-wrap justify-between items-end gap-4">
            <div>
              <div className="text-xs font-bold text-[#00f2fe] tracking-wider uppercase mb-1">Portfólio</div>
              <h2 className="text-2xl md:text-3xl font-extrabold text-white">Projetos em Destaque</h2>
              <p className="text-xs md:text-sm text-gray-400 mt-1">Navegue pelas principais aplicações e automações desenvolvidas.</p>
            </div>
            
            <a 
              href="https://github.com/JoseRicadoTAS" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#1e2640]/55 hover:bg-[#1e2640] border border-[#1e2640] hover:border-[#00f2fe]/40 px-4 py-2.5 rounded-lg text-xs font-bold text-white transition-all"
            >
              <svg className="w-4.5 h-4.5 text-[#00f2fe] fill-current" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
              <span>Ver Perfil Completamente no GitHub</span>
            </a>
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {projects.map((proj, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-[#0f1322] border border-[#1e2640] hover:border-[#00f2fe]/40 rounded-2xl p-6 flex flex-col justify-between transition-all duration-300 group shadow-lg"
              >
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-[#1e2640] text-gray-400">
                      {proj.type}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#00f2fe] bg-[#00f2fe]/10 px-2.5 py-0.5 rounded-full border border-[#00f2fe]/20">
                      <Terminal size={10} />
                      {proj.status}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white group-hover:text-[#00f2fe] transition-colors">
                    {proj.title}
                  </h3>

                  <p className="text-xs md:text-sm text-gray-400 leading-relaxed">
                    {proj.description}
                  </p>

                  {/* Bullet features */}
                  <div className="space-y-1.5 pt-2 border-t border-[#1e2640]">
                    <p className="text-[11px] font-bold text-gray-300 uppercase tracking-wide">Destaques:</p>
                    {proj.features.map((feat, fidx) => (
                      <div key={fidx} className="flex items-center gap-2 text-xs text-gray-400">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#00f2fe]" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-4 mt-6">
                  {/* Tech stack badges */}
                  <div className="flex flex-wrap gap-1.5">
                    {proj.tech.map((t, tidx) => (
                      <span key={tidx} className="text-[10px] font-medium bg-[#1e2640]/40 text-gray-300 px-2 py-0.5 rounded border border-[#1e2640]">
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Link action */}
                  <a
                    href={proj.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 bg-[#1e2640]/50 hover:bg-[#1e2640] border border-[#1e2640] hover:border-[#00f2fe]/30 py-2.5 rounded-lg text-xs font-bold text-gray-200 transition-colors"
                  >
                    <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                    </svg>
                    Código no GitHub
                    <ExternalLink size={10} />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Certifications and Studies info inside Projects area */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
            <div className="p-6 bg-[#0f1322] border border-[#1e2640] rounded-xl space-y-4">
              <div className="flex items-center gap-3">
                <Award className="text-[#00f2fe]" size={20} />
                <h3 className="text-md font-bold text-white">Certificações & Cursos</h3>
              </div>
              <ul className="space-y-2 text-xs md:text-sm text-gray-400">
                <li className="flex justify-between items-center">
                  <span>Web Scraping do Zero ao Avançado</span>
                  <span className="text-gray-500 font-mono text-xs">Completo</span>
                </li>
                <li className="flex justify-between items-center">
                  <span>Linux Completo & Admin</span>
                  <span className="text-gray-500 font-mono text-xs">Completo</span>
                </li>
                <li className="flex justify-between items-center">
                  <span>Wireshark & Nmap para SI</span>
                  <span className="text-gray-500 font-mono text-xs">Completo</span>
                </li>
                <li className="flex justify-between items-center">
                  <span>Análise de Dados com Python</span>
                  <span className="text-[#00f2fe] font-mono text-xs">Em Andamento</span>
                </li>
              </ul>
            </div>

            <div className="p-6 bg-[#0f1322] border border-[#1e2640] rounded-xl space-y-4 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <Code2 className="text-[#00f2fe]" size={20} />
                  <h3 className="text-md font-bold text-white">Idiomas</h3>
                </div>
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-xs font-bold mb-1">
                      <span>Português</span>
                      <span className="text-[#00f2fe]">Fluente / Nativo</span>
                    </div>
                    <div className="h-1.5 w-full bg-[#1e2640] rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-[#4facfe] to-[#00f2fe] w-full rounded-full" />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs font-bold mb-1">
                      <span>Inglês</span>
                      <span className="text-gray-400">Básico (Estudos Ativos)</span>
                    </div>
                    <div className="h-1.5 w-full bg-[#1e2640] rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-[#4facfe] to-[#00f2fe] w-[35%] rounded-full" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section id="contact" className="px-4 lg:px-8 py-20 border-t border-[#1e2640] max-w-7xl mx-auto">
        <div className="space-y-12">
          <div className="text-center max-w-xl mx-auto">
            <div className="text-xs font-bold text-[#00f2fe] tracking-wider uppercase mb-1">Contato</div>
            <h2 className="text-2xl md:text-3xl font-extrabold text-white">Mande uma Mensagem</h2>
            <p className="text-xs md:text-sm text-gray-400 mt-2">Dúvidas, propostas comerciais ou feedback? Fique à vontade para escrever.</p>
          </div>

          <ContactForm />
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#1e2640] bg-[#070a13] py-8 px-4 lg:px-8 text-center text-xs text-gray-500">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <p>© {new Date().getFullYear()} José Ricardo Silva. Todos os direitos reservados.</p>
          <div className="flex gap-4 text-gray-400">
            <a href="https://github.com/JoseRicadoTAS" target="_blank" rel="noopener noreferrer" className="hover:text-[#00f2fe] transition-colors">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
            </a>
            <a href="https://www.linkedin.com/in/josericardotas" target="_blank" rel="noopener noreferrer" className="hover:text-[#00f2fe] transition-colors">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
              </svg>
            </a>
          </div>
        </div>
      </footer>

    </div>
  );
}
