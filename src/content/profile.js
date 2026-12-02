// Fonte única dos dados pessoais, links e números do portfólio.
// Todo número aqui é verificável no histórico git dos repositórios (ver README).

export const profile = {
  name: 'Lucas Marques',
  fullName: 'Lucas Marques da Rocha',
  role: 'Desenvolvedor de Software',
  focus: 'Backend · Full-stack',
  location: 'Pará, Brasil',
  // Empresa atual sem nome, por decisão do Lucas: só o setor aparece.
  currentCompany: 'Assessoria de investimentos',
  currentStatus: 'Hoje no mercado financeiro',
  availability: 'Aberto a conversas sobre novas oportunidades',
  // *itálico* e **negrito** são convertidos por rich().
  headline: 'Sistemas que *sustentam* operações reais.',
  summary:
    'Desenvolvo backend, APIs e integrações para operações financeiras — da migração de um ERP legado ao CRM que o time comercial usa todo dia. Python com arquitetura hexagonal, PostgreSQL e SQL Server, e frontend em React quando a entrega pede.',
};

export const links = {
  email: 'ti.lucas.mr@gmail.com',
  github: 'https://github.com/Mr-Lucas-m',
  githubUser: 'Mr-Lucas-m',
  linkedin: 'https://www.linkedin.com/in/lucas-marques-dev-back-end',
  whatsapp: 'https://wa.me/5591988246476',
  phoneDisplay: '+55 (91) 98824-6476',
  cv: '/Curriculo%20-%20Lucas%20Marques%20Da%20Rocha.pdf',
  cvDownloadName: 'Curriculo - Lucas Marques.pdf',
  sourceCode: 'https://github.com/Mr-Lucas-m/Portif-lio',
};

// Números do hero. Fonte: git log dos repositórios da empresa atual (commits sem merge,
// assunto deduplicado), contagem de rotas FastAPI e de funções de teste por módulo.
export const metrics = [
  { value: '810+', label: 'commits na plataforma da empresa atual desde abr/2026' },
  { value: '256', suffix: '/279', label: 'commits do módulo de Câmbio são de minha autoria' },
  { value: '110+', label: 'rotas de API nos módulos de Câmbio e CRM' },
  { value: '3.400+', label: 'testes automatizados nesses dois módulos' },
];

// Camadas do hero: as seis cores da paleta, do fundo (infra) à frente (interface).
export const layers = [
  { id: 'L6', name: 'Infra', tech: 'Docker · CI/CD · Jobs' },
  { id: 'L5', name: 'Integrações', tech: 'AWS · Seguradora · Legado' },
  { id: 'L4', name: 'Dados', tech: 'PostgreSQL · SQL Server' },
  { id: 'L3', name: 'Domínio', tech: 'Hexagonal · TDD' },
  { id: 'L2', name: 'API', tech: 'FastAPI · REST · BFF' },
  { id: 'L1', name: 'Interface', tech: 'React · TypeScript' },
];

export const about = {
  paragraphs: [
    'Sou desenvolvedor de software com base forte em **backend e dados**. Hoje, numa assessoria de investimentos, construo módulos do ERP e da plataforma interna que atendem câmbio, previdência, o CRM do time comercial e a rede de franquias.',
    'Meu trabalho vai do modelo de dados à tela: escrevo o domínio em Python com arquitetura hexagonal, exponho APIs em FastAPI, versiono o schema com Alembic, integro serviços da AWS e entrego o frontend em React + TypeScript quando a funcionalidade pede.',
    'Antes disso, automatizei processos e criei ferramentas internas que seguem em uso — monitoramento de bancos SQL Server, extração de dados de PDFs e pipelines de dados com IA.',
  ],
  principles: [
    {
      title: 'Paridade antes de reescrever',
      text: 'Ao migrar um legado, o novo sistema prova com golden master que calcula igual ao antigo antes de substituí-lo.',
    },
    {
      title: 'Teste como contrato',
      text: 'Cenários BDD em português descrevem a regra de negócio; os testes viram a especificação que o time lê.',
    },
    {
      title: 'Nenhum dado se perde',
      text: 'Migrações conferem origem × destino linha a linha e somatórios centavo a centavo, com descarte sempre justificado.',
    },
  ],
  education: {
    course: 'Sistemas de Informação',
    institution: 'Estácio FAP',
    detail: 'Graduação · previsão 06/2027',
  },
  certification: {
    title: 'Banco de Dados Expert: Linguagem SQL e Administração',
    issuer: 'Udemy · 34h · jun/2026',
    url: 'https://ude.my/UC-bc1bc7c4-0d2d-49a7-a492-3188b9d282f3',
  },
};
