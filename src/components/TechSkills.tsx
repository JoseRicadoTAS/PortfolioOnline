'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Bot, Layers, CheckSquare, BarChart3, Brain } from 'lucide-react';

interface Skill {
  name: string;
  level: number; // percentage
}

interface SkillCategory {
  title: string;
  icon: React.ReactNode;
  skills: Skill[];
}

const skillCategories: SkillCategory[] = [
  {
    title: 'Desenvolvimento',
    icon: <Code2 className="text-[#00f2fe]" size={20} />,
    skills: [
      { name: 'Python', level: 90 },
      { name: 'FastAPI', level: 85 },
      { name: 'JavaScript', level: 80 },
      { name: 'TypeScript', level: 75 },
      { name: 'React (Next.js)', level: 75 },
      { name: 'Streamlit', level: 85 },
      { name: 'HTML & CSS', level: 85 },
    ],
  },
  {
    title: 'Automação & Scraping',
    icon: <Bot className="text-[#00f2fe]" size={20} />,
    skills: [
      { name: 'Selenium', level: 95 },
      { name: 'Playwright', level: 90 },
      { name: 'Scrapy', level: 85 },
      { name: 'BeautifulSoup', level: 90 },
      { name: 'Requests', level: 95 },
    ],
  },
  {
    title: 'Qualidade (QA)',
    icon: <CheckSquare className="text-[#00f2fe]" size={20} />,
    skills: [
      { name: 'Testes Automatizados', level: 88 },
      { name: 'Testes Manuais / QA', level: 90 },
      { name: 'Validação de APIs', level: 88 },
      { name: 'Análise de Logs', level: 92 },
    ],
  },
  {
    title: 'Infraestrutura & Git',
    icon: <Layers className="text-[#00f2fe]" size={20} />,
    skills: [
      { name: 'Git & GitHub', level: 90 },
      { name: 'Linux OS', level: 85 },
      { name: 'Docker', level: 70 },
    ],
  },
  {
    title: 'Negócios & Gestão',
    icon: <BarChart3 className="text-[#00f2fe]" size={20} />,
    skills: [
      { name: 'Mapeamento de Sistemas', level: 90 },
      { name: 'Levantamento de Requisitos', level: 88 },
      { name: 'BPMN', level: 75 },
      { name: 'Liderança de Equipes', level: 80 },
    ],
  },
  {
    title: 'Inteligência Artificial',
    icon: <Brain className="text-[#00f2fe]" size={20} />,
    skills: [
      { name: 'Engenharia de Prompt (ChatGPT/Claude)', level: 95 },
      { name: 'Cursor & GitHub Copilot', level: 95 },
      { name: 'Integração de APIs de LLM', level: 80 },
    ],
  },
];

export default function TechSkills() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {skillCategories.map((category, catIndex) => (
        <motion.div
          key={catIndex}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: catIndex * 0.05 }}
          className="bg-[#0f1322] border border-[#1e2640] rounded-xl p-6 hover:border-[#00f2fe]/40 transition-all duration-300 shadow-[0_4px_12px_rgba(0,0,0,0.1)]"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-[#1e2640]/50 rounded-lg">
              {category.icon}
            </div>
            <h3 className="text-md font-bold text-white tracking-wide">
              {category.title}
            </h3>
          </div>

          <div className="space-y-4">
            {category.skills.map((skill, skillIndex) => (
              <div key={skillIndex} className="space-y-1.5">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-gray-300">{skill.name}</span>
                  <span className="text-[#00f2fe]/80">{skill.level}%</span>
                </div>
                
                {/* Progress track */}
                <div className="h-1.5 w-full bg-[#1e2640] rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: skillIndex * 0.05 }}
                    className="h-full bg-gradient-to-r from-[#4facfe] to-[#00f2fe] rounded-full"
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      ))}
    </div>
  );
}
