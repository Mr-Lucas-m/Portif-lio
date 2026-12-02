import { profile } from './profile.js';

// Cases organizados por relevância. `kind` separa trabalho profissional de pessoal.
// Nada aqui expõe dado de cliente, credencial, volume de negócio ou nome de parceiro.

export const featuredCases = [
  {
    id: 'cambio',
    kind: 'Profissional',
    company: profile.currentCompany,
    title: 'Câmbio: do ERP legado a um serviço auditável',
    lead: 'Migrei o módulo de câmbio de um ERP legado com prova de que cada cálculo bate, centavo a centavo, com o sistema antigo.',
    problem:
      'Registro de operações, comissões em camadas e conciliação com parceiros viviam num ERP legado em SQL Server, com as fórmulas espalhadas pelo código antigo. Qualquer divergência na migração viraria erro financeiro.',
    solution:
      'Um serviço FastAPI com arquitetura hexagonal sobre PostgreSQL. As fórmulas do legado viraram um golden master que recalcula IOF, IR, resultado e comissão e mede a aderência. Um ETL em etapas migra a base e prova, a cada ensaio, que nada se perdeu.',
    contribution:
      'Autor de 256 dos 279 commits do módulo: modelagem, domínio, API, migração de dados, integrações com a AWS e as telas em React na plataforma interna.',
    diagram: 'migration',
    numbers: [
      { value: '51', label: 'rotas de API' },
      { value: '1.400+', label: 'testes (unidade, integração, BDD)' },
      { value: '26', label: 'migrações Alembic' },
      { value: '~60s', label: 'ensaio de carga em 14 etapas' },
    ],
    decisions: [
      'Golden master das fórmulas do legado, em cenários BDD (Gherkin em português), como prova de paridade de cálculo e comissão.',
      'ETL em streaming e em chunks, sem pandas: cada linha é carregada ou descartada com motivo, e a linha original viaja junto para auditoria.',
      'Motor de conciliação entre o ERP e os arquivos dos parceiros, com detecção automática de layout e tratamento de diferenças.',
      'Feature flag de virada legado ↔ novo com kill-switch fail-closed, e sincronização diária nos dois sentidos durante a transição.',
      'Autorização por perfil em todas as rotas, autenticação via Cognito, arquivos no S3 e notificações por e-mail (SES).',
      'Performance guiada por consulta: índices compostos para a conciliação e leitura em lote em vez de uma consulta por linha.',
    ],
    stack: ['Python', 'FastAPI', 'SQLAlchemy 2', 'PostgreSQL', 'SQL Server', 'Alembic', 'pytest-bdd', 'AWS Cognito · S3 · SES', 'React', 'TypeScript'],
  },
  {
    id: 'crm',
    kind: 'Profissional',
    company: profile.currentCompany,
    title: 'CRM comercial: o motor por trás do app do vendedor',
    lead: 'Do primeiro commit ao funil completo: o backend que organiza leads, contatos, reuniões e propostas do time comercial.',
    problem:
      'O time comercial precisava de um CRM próprio, integrado ao app do vendedor, com qualificação de leads, cadência de contato, reuniões e um funil diferente para cada produto.',
    solution:
      'Um módulo hexagonal novo, criado do zero: domínio de leads e pessoas com recorte por dono, cadência de contato em dias úteis, reuniões com link do Teams e horário do Outlook, formulário seguro para o cliente e um motor de esteiras que calcula o valor de cada card.',
    contribution:
      'Criei o andaime do módulo e sou autor de 258 dos 370 commits: domínio, casos de uso, rotas, migrações, jobs e otimização de consultas.',
    diagram: 'funnel',
    numbers: [
      { value: '62', label: 'rotas de API' },
      { value: '2.000+', label: 'testes automatizados' },
      { value: '42', label: 'migrações de schema' },
      { value: '256 bits', label: 'token do link do cliente' },
    ],
    decisions: [
      'Link do formulário do cliente com token de 256 bits; o banco guarda só o hash, com sessão de 30 minutos e resposta única.',
      'Cadência de 8 tarefas nos dias 1, 2, 3 e 5, contada em dias úteis do calendário das esteiras.',
      'Fichas duplicadas da mesma pessoa são unidas pelo dado mais recente, com histórico e auditoria preservados.',
      'Jobs de retentativa protegidos por advisory lock do PostgreSQL, sem execução concorrente.',
      'Teto de instruções SQL por caso de uso nos testes: o Início abre com 4 consultas, contagens numa só, RETURNING ao mover cards e índices parciais.',
      'Regras de negócio rodam dentro da transação de quem chama: evento, auditoria e chave de idempotência gravados juntos.',
    ],
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'SQLAlchemy 2', 'Alembic', 'pytest', 'Docker'],
  },
];

export const moreCases = [
  {
    id: 'previdencia',
    kind: 'Profissional',
    company: profile.currentCompany,
    title: 'Previdência: cotação e proposta ponta a ponta',
    problem: 'Assessores precisavam cotar e enviar propostas de previdência sem sair da plataforma interna.',
    solution:
      'Wizard em etapas (plano, destino, fundos, beneficiários, proponente, pagamento e confirmação), BFF que repassa o contrato do serviço, mocks MSW para desenvolver antes do backend existir e observabilidade com Sentry e request_id.',
    contribution: 'Frontend do módulo e BFF; correções de resiliência na integração com a seguradora.',
    stack: ['React 19', 'TanStack Query · Router', 'MUI Joy', 'MSW', 'FastAPI', 'Sentry'],
  },
  {
    id: 'franquias',
    kind: 'Profissional',
    company: profile.currentCompany,
    title: 'Franquias: área do franqueado',
    problem: 'Sócios de unidades franqueadas precisavam acessar a plataforma com o próprio e-mail, de qualquer domínio.',
    solution:
      'Módulo no ERP e telas na plataforma: acesso do sócio por e-mail (decisão registrada em ADR), seletor de unidade, cadastro administrativo e job de acessos como task efêmera no ECS, sem fila dedicada.',
    contribution: 'Backend no ERP, BFF e telas no frontend da plataforma.',
    stack: ['FastAPI', 'PostgreSQL', 'React', 'TypeScript', 'AWS ECS'],
  },
  {
    id: 'monfast',
    kind: 'Profissional',
    company: 'Frango Americano',
    status: 'Em produção',
    title: 'MonFast: monitoramento de bancos entre filiais',
    problem: 'Os sistemas das filiais dependem de conexões com vários bancos; uma queda precisa ser detectada e avisada antes de virar problema na operação.',
    solution:
      'Monitoramento periódico de bancos SQL Server e MariaDB via ODBC, com consultas de saúde, alertas por WhatsApp e e-mail, intervalo entre alertas para evitar spam e execução contínua como serviço do Windows (NSSM).',
    contribution: 'Desenvolvido por mim durante o estágio, com backend em Python e painel em React.',
    stack: ['Python', 'FastAPI', 'pyodbc', 'SQL Server', 'React', 'Vite'],
    repo: 'https://github.com/Mr-Lucas-m/MonFast',
  },
  {
    id: 'ajustefast',
    kind: 'Profissional',
    company: 'Frango Americano',
    status: 'Em produção',
    title: 'AjusteFast: extratos em PDF viram planilhas',
    problem: 'Dados de extratos bancários em PDF precisavam ser transcritos para planilhas, um trabalho manual e sujeito a erro.',
    solution:
      'Extração de tabelas com Tabula, Camelot e PyPDF2, limpeza e padronização com Pandas e exportação para a planilha padrão, numa interface desktop com PyWebView.',
    contribution: 'Desenvolvido em dupla; em uso contínuo na empresa.',
    stack: ['Python', 'Pandas', 'Tabula', 'Camelot', 'PyWebView'],
    repo: 'https://github.com/Mr-Lucas-m/AjusteFAST',
  },
  {
    id: 'datalake',
    kind: 'Profissional',
    company: 'Vanguardia',
    title: 'Data Lake com análise via LLM',
    problem: 'Dados operacionais e comerciais espalhados em várias fontes deixavam lenta a geração de relatórios e KPIs.',
    solution:
      'Data Lake com pipelines de ingestão, tratamento e armazenamento, e um modelo de linguagem para consultar métricas em linguagem natural.',
    contribution: 'Pipelines de ingestão e tratamento (ETL) e automações com IA.',
    stack: ['Python', 'ETL', 'LangChain', 'LLM'],
  },
];

// Projetos pessoais vêm do GitHub em tempo real (seção Projetos). Estas notas dão título
// e descrição aos repositórios públicos que não têm descrição no GitHub.
export const repoNotes = {
  'mfast-chat': {
    title: 'MFast',
    text: 'Assistente RAG que responde a partir de manuais técnicos de hardware, com busca vetorial (LangChain + ChromaDB).',
    demo: 'https://mfast-demo.vercel.app',
  },
  GameColec: { title: 'GameColec API', text: 'API REST de coleção de games e consoles, com JWT, papéis admin/user e testes automatizados.' },
  FinanceFast: { text: 'API modular de finanças (auth, dashboard, usuários) em Python.' },
  MonFast: { text: 'Monitoramento de conexões SQL Server/MariaDB com alertas automáticos. Em produção.' },
  AjusteFAST: { title: 'AjusteFast', text: 'Extração de tabelas de PDFs e exportação para planilhas. Em produção.' },
  'Portif-lio': { title: 'Este portfólio', text: 'Vite sem framework: conteúdo como dados, HTML gerado no build.' },
  'Pro-Formulario': { text: 'Formulário dinâmico em HTML, CSS e JavaScript.' },
};

// Repositórios do perfil que não são projetos.
export const hiddenRepos = ['Mr-Lucas-m'];

export const privateProjects = [
  {
    title: 'EcommerBS',
    text: 'API de e-commerce em Java 21 + Spring Boot 3, com JWT, controle por papéis e Swagger/OpenAPI.',
  },
];
