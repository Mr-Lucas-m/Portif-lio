import { profile } from './profile.js';

// Experiência profissional, da mais recente para a mais antiga.
// `period` só aparece quando informado: não invente datas aqui.

export const experience = [
  {
    company: profile.currentCompany,
    role: 'Desenvolvedor de Software',
    period: '2026 — atual',
    current: true,
    summary:
      'Backend e frontend de módulos do ERP e da plataforma interna: serviços FastAPI com arquitetura hexagonal, PostgreSQL, AWS e telas em React.',
    fronts: [
      {
        name: 'Câmbio',
        caseId: 'cambio',
        text: 'Migração do módulo do ERP legado em SQL Server para um serviço novo, com paridade de cálculo comprovada e conciliação com parceiros.',
      },
      {
        name: 'CRM comercial',
        caseId: 'crm',
        text: 'Backend do CRM que atende o app do vendedor: leads, cadência de contato, reuniões, formulário do cliente e funil por produto.',
      },
      {
        name: 'Previdência',
        caseId: 'previdencia',
        text: 'Wizard de proposta, BFF e integração com a seguradora no frontend da plataforma.',
      },
      {
        name: 'Franquias',
        caseId: 'franquias',
        text: 'Módulo no ERP e área do franqueado: acesso por e-mail, escolha de unidade e cadastro administrativo.',
      },
    ],
    stack: ['Python', 'FastAPI', 'SQLAlchemy 2', 'PostgreSQL', 'SQL Server', 'Alembic', 'React 19', 'TypeScript', 'AWS', 'Docker'],
  },
  {
    company: 'Vanguardia',
    role: 'Desenvolvedor de Software',
    summary:
      'APIs REST em FastAPI com PostgreSQL, pipelines de dados (ETL) entre sistemas e automações em Python integradas a IA (LangChain), além da evolução de softwares internos.',
    highlights: [
      'Data Lake para consolidar dados operacionais e comerciais, com KPIs e consulta de métricas em linguagem natural via LLM.',
      'Reparo e evolução de softwares internos, com ganho de estabilidade e produtividade operacional.',
    ],
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'ETL', 'LangChain'],
  },
  {
    company: 'Frango Americano',
    role: 'Desenvolvedor Back-End',
    note: 'Efetivado após o estágio em TI',
    summary:
      'Sistemas internos com autonomia: tratamento de dados e automação de processos críticos. Entreguei ferramentas que seguem em produção, como o MonFast e o AjusteFast.',
    highlights: [
      'Como estagiário: automação de tarefas repetitivas com Python (Selenium, PyAutoGUI, pywhatkit) e apoio ao suporte técnico.',
    ],
    stack: ['Python', 'FastAPI', 'SQL Server', 'pyodbc', 'Pandas', 'React'],
  },
];
