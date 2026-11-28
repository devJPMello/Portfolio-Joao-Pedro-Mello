export interface Project {
  id: string;
  name: string;
  category: 'main' | 'contribution' | 'ai';
  problem?: string;
  solution?: string;
  technologies: string[];
  highlights: string[];
  demoUrl?: string;
  repoUrl?: string;
  image?: { src: string; alt: string; width?: number; height?: number };
  metrics?: { value: string; label: string }[];
  extraLinks?: { label: string; url: string }[];
  company?: string;
  role?: string;
  contribution?: string;
  aiFeatures?: {
    service: string;
    agent: string;
    automation: string;
  };
}

export const projects: Project[] = [
  {
    id: '0',
    name: 'ClimaAgro | Monitoramento climático e agrícola (TCC)',
    category: 'main',
    problem:
      'Produtores rurais e analistas têm dificuldade em cruzar clima e produtividade por região, acompanhar alertas oficiais e tirar dúvidas técnicas rapidamente, com dados espalhados em várias fontes públicas.',
    solution:
      'Desenvolvi, como TCC, uma plataforma full stack que consolida dados do IBGE (LSPA/SIDRA), Open-Meteo, CPTEC/INPE e INMET em PostgreSQL com PostGIS. Construí pipelines ETL em Python, dashboards geoespaciais com React e Leaflet (mapas coropléticos por UF), séries temporais e comparativo clima × produtividade, além do IAgro, um assistente com Google Gemini que responde com base nos dados da plataforma e analisa fotos. Autenticação com Clerk e sincronização climática agendada (06h e 18h) com GitHub Actions.',
    technologies: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Leaflet', 'Recharts', 'Node.js', 'Express', 'Sequelize', 'PostgreSQL + PostGIS', 'Python (ETL)', 'Google Gemini', 'Clerk', 'GitHub Actions', 'Render'],
    highlights: [
      'Pipelines ETL com dados do IBGE (LSPA/SIDRA) e da Open-Meteo, armazenados em PostgreSQL com PostGIS',
      'Dashboards geoespaciais: mapa climático e mapa de produtividade por UF',
      'Alertas oficiais do INMET atualizados automaticamente',
      'IAgro: chatbot com Google Gemini que responde com base nos dados da plataforma',
      'Exportação de relatórios, inclusive gerados por IA',
      'Deploy no Render com sincronização agendada via GitHub Actions'
    ],
    image: { src: '/projects/climaagro.png', alt: 'Dashboard do ClimaAgro com indicadores climáticos e resumo por estado', width: 1915, height: 941 },
    metrics: [
      { value: '4', label: 'fontes de dados integradas' },
      { value: '2x/dia', label: 'sincronização automática' },
      { value: 'TCC', label: 'projeto de conclusão de curso' }
    ],
    demoUrl: 'https://climaagro.onrender.com',
    repoUrl: 'https://github.com/devJPMello/ClimaAgro'
  },
  {
    id: '8',
    name: 'FinanceFlow | Finanças para pessoa física e MEI',
    category: 'main',
    problem:
      'Extratos bancários não mostram com clareza para onde vai o dinheiro, e quem é MEI ainda precisa separar as contas pessoais das da empresa, acompanhar o limite de faturamento e não perder os prazos das obrigações.',
    solution:
      'Desenvolvi do banco de dados ao deploy uma aplicação full stack que importa extratos bancários, controla orçamentos e mostra tudo em dashboard e relatórios, com perfis separados para pessoa física e MEI. No modo MEI, ela acompanha o limite de faturamento com projeção e alertas, monta o calendário do DAS e da declaração anual e gera um relatório de apoio à declaração com exportação em PDF.',
    technologies: [
      'React',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'TanStack Query',
      'Storybook',
      'NestJS',
      'Prisma',
      'PostgreSQL',
      'Zod',
      'JWT',
      'Playwright',
      'Docker',
      'GitHub Actions',
      'Render',
      'Neon'
    ],
    highlights: [
      'Importação de extratos em CSV, XLSX, XLS e OFX, com revisão, detecção de duplicadas e opção de desfazer',
      'Contas, categorias, transações (Pix, débito e crédito), parcelas, recorrências, tags e comprovantes',
      'Regras de categorização, orçamentos com alertas em 80% e 100%, dashboard e relatórios',
      'Perfis separados para pessoa física e MEI, com validação de CNPJ (inclusive alfanumérico)',
      'Termômetro do limite de faturamento, com cálculo proporcional no ano de abertura, projeção e alertas por nível',
      'Transferências entre perfis (pró-labore), que não contam como receita, despesa ou faturamento',
      'Calendário do DAS e da declaração anual considerando dias úteis, com lembretes e atrasos em destaque',
      'Relatório de apoio à declaração anual, com valores prontos para copiar e exportação em PDF',
      'Front em Atomic Design com Storybook e schemas Zod compartilhados com o back em um monorepo',
      'Cálculos de limite, calendário e relatório em funções puras, separadas do banco, com valores do MEI em centavos inteiros',
      'Migração dos registros existentes para o modelo de perfis, com scripts de reversão testados',
      'Mais de 200 testes automatizados: unitários, API com banco real e fluxos no navegador com Playwright',
      'JWT com refresh rotativo, isolamento por usuário e perfil, Docker, CI no GitHub Actions, Render e Neon'
    ],
    image: { src: '/projects/financeflow.png', alt: 'Dashboard do FinanceFlow com saldo, receitas, despesas e gastos por categoria', width: 1900, height: 939 },
    metrics: [
      { value: '200+', label: 'testes automatizados' },
      { value: 'PF + MEI', label: 'perfis separados' },
      { value: '4', label: 'formatos de extrato importados' }
    ],
    demoUrl: 'https://financeflow-web-udqr.onrender.com',
    repoUrl: 'https://github.com/devJPMello/FinanceFlow'
  },
  {
    id: '9',
    name: 'Bomba Certa | Mapa colaborativo de preços de combustível',
    category: 'main',
    problem:
      'Quem abastece em Palmas-TO não tem como saber qual posto está mais barato por perto, e os preços mudam o tempo todo, o que deixa qualquer lista estática desatualizada.',
    solution:
      'Desenvolvi um mapa colaborativo em que o usuário vê os postos num raio ao redor, ordenados do mais barato ao mais caro, e reporta ou confirma preços para manter os dados atualizados. Preços muito fora da mediana da cidade ficam pendentes até serem confirmados por outros usuários, e é possível criar alertas de preço. É um monorepo com API em NestJS 11, Prisma e PostgreSQL/PostGIS (consultas de raio com ST_DWithin e índice GIST), filas BullMQ/Redis para os alertas e a importação mensal de dados da ANP, e front em React 19 com Leaflet, PWA com modo offline e app Expo (React Native).',
    technologies: [
      'NestJS 11',
      'Prisma',
      'PostgreSQL + PostGIS',
      'BullMQ',
      'Redis',
      'JWT',
      'React 19',
      'Vite',
      'Tailwind CSS 4',
      'Leaflet',
      'PWA',
      'Storybook',
      'Expo (React Native)',
      'GitHub Actions',
      'Render',
      'Neon'
    ],
    highlights: [
      'Mapa com os postos num raio ao redor, ordenados do mais barato ao mais caro',
      'Preços reportados e confirmados pelos usuários; valores fora da mediana da cidade ficam pendentes até serem confirmados',
      'Alertas de preço e importação mensal de dados da ANP processados em filas com BullMQ e Redis',
      'Consultas geoespaciais de raio com PostGIS (ST_DWithin e índice GIST)',
      'Autenticação com JWT e refresh tokens rotativos',
      'Front em React 19, Vite, Tailwind 4 e Leaflet, instalável como PWA e com modo offline',
      'Storybook com testes de acessibilidade (axe) e app mobile em Expo (React Native)',
      'Testes unitários e de integração contra Postgres e Redis reais, com CI no GitHub Actions',
      'Deploy gratuito: Render (API e site) e Neon (banco)'
    ],
    image: { src: '/projects/bombacerta.webp', alt: 'Mapa do Bomba Certa com postos de Palmas-TO e preços de combustível', width: 1568, height: 772 },
    metrics: [
      { value: 'PWA', label: 'com modo offline' },
      { value: 'Web + Mobile', label: 'React e Expo (React Native)' }
    ],
    demoUrl: 'https://bomba-certa-web.onrender.com',
    repoUrl: 'https://github.com/devJPMello/AbasteceA-',
    extraLinks: [{ label: 'API', url: 'https://bomba-certa-api.onrender.com' }]
  },
  {
    id: '10',
    name: 'Racha | Divisão de contas em grupo com Pix',
    category: 'main',
    problem:
      'Em viagens e apartamentos compartilhados, cada pessoa paga uma coisa e no fim é difícil saber quem deve para quem, sem fazer um monte de transferências nem errar centavos.',
    solution:
      'Desenvolvi um app em que cada pessoa lança o que pagou, o sistema calcula os saldos, mostra quem deve para quem com o menor número de transferências e gera um Pix copia e cola com QR Code para quitar (o app só gera o código, não processa pagamentos). O projeto reúne API, aplicação web e app mobile em um monorepo TypeScript, com a mesma validação Zod nos três.',
    technologies: [
      'TypeScript',
      'NestJS',
      'Prisma',
      'PostgreSQL',
      'React',
      'Vite',
      'Tailwind CSS',
      'TanStack Query',
      'React Hook Form',
      'Zod',
      'React Native',
      'Expo',
      'Jest',
      'Vitest',
      'Docker',
      'GitHub Actions',
      'Render',
      'Neon'
    ],
    highlights: [
      'Cadastro, login e grupos com convite por link',
      'Divisão igual, por valor exato, porcentagem ou partes',
      'Saldos e registro de pagamentos, inclusive parciais, com Pix copia e cola e QR Code',
      'Feed de atividades e gráficos de gastos',
      'Web responsiva com tema claro e escuro e app mobile com as mesmas funções',
      'Simplificação de dívidas: número mínimo de transferências com programação dinâmica até 16 pessoas com saldo, e algoritmo guloso acima disso',
      'Dinheiro sem erro de arredondamento: valores em centavos inteiros e distribuição determinística das sobras',
      'Consistência: transações, controle de versão na edição e criação de despesa sem duplicidade',
      'Segurança: argon2id, JWT com refresh token rotativo e limite de tentativas',
      'Mais de 800 testes automatizados e CI no GitHub Actions'
    ],
    image: { src: '/projects/racha-grupo.png', alt: 'Grupo de viagem no Racha com despesas divididas e valor a receber', width: 1440, height: 900 },
    metrics: [
      { value: '800+', label: 'testes automatizados' },
      { value: 'Web + Mobile', label: 'React e React Native (Expo)' }
    ],
    demoUrl: 'https://racha-b1d0.onrender.com',
    repoUrl: 'https://github.com/devJPMello/Racha',
    extraLinks: [{ label: 'Documentação da API', url: 'https://racha-b1d0.onrender.com/docs' }]
  },
  {
    id: '3',
    name: 'Nexus - Plataforma de Agentes de IA Especializados',
    category: 'ai',
    problem: 'Usuários precisavam de uma solução unificada para interagir com múltiplos agentes de IA especializados, mantendo contexto de conversas anteriores e gerenciando diferentes tipos de interações (chat livre, criação de planos de estudo e geração de resumos) de forma organizada e eficiente.',
    solution: 'Desenvolvi o Nexus, uma plataforma completa com 3 agentes especializados (Chat Livre, Planos de Estudo e Resumos), sistema de threads para conversas contínuas, histórico completo com busca e listagem, e uma API REST minimalista com apenas 4 endpoints essenciais, integrada a um frontend React moderno.',
    technologies: ['React', 'TypeScript', 'Node.js', 'REST API', 'Azure OpenAI', 'OpenAI API'],
    highlights: [
      '3 agentes especializados: Chat Livre, Planos de Estudo e Resumos, cada um otimizado para sua função específica',
      'Sistema de threads robusto que permite conversas contínuas e manutenção de contexto entre interações',
      'Histórico completo com funcionalidades de busca e listagem para fácil acesso a conversas anteriores',
      'Gerenciamento completo de threads: criação, remoção e organização de conversas',
      'API REST limpa e minimalista com apenas 4 endpoints essenciais, garantindo simplicidade e performance',
      'Frontend React integrado com serviços prontos para consumo da API, proporcionando experiência fluida'
    ],
    aiFeatures: {
      service: 'Azure OpenAI / OpenAI API',
      agent: '3 agentes especializados: Chat Livre (conversação geral), Planos de Estudo (criação de planos personalizados) e Resumos (geração de resumos inteligentes)',
      automation: 'Automação completa do fluxo de interação com IA através de sistema de threads, permitindo conversas contextuais e histórico persistente para múltiplos agentes especializados'
    },
    metrics: [
      { value: '3', label: 'agentes especializados' }
    ],
    repoUrl: 'https://github.com/BitStudioLabs/nexus/tree/develop'
  },
  {
    id: '7',
    name: 'SGD-Municípios | Plataforma GovTech de Processo Eletrônico',
    category: 'contribution',
    company: 'New Code',
    role: 'Desenvolvedor Full Stack (abr. 2026 – nov. 2026)',
    contribution: 'Plataforma multi-tenant de gestão eletrônica de documentos e processos para prefeituras do Tocantins, cobrindo autuação, tramitação, assinatura, busca por OCR e portal do cidadão com login gov.br. Atuei no desenvolvimento full stack, com React no frontend e NestJS, TypeScript e PostgreSQL no backend, elaborando documentação técnica e plano de implementação antes de cada entrega.',
    technologies: ['React', 'NestJS', 'TypeScript', 'PostgreSQL', 'Multi-tenant', 'IA / Embeddings', 'Acessibilidade', 'GovTech', 'Prisma', 'Playwright', 'Object Storage'],
    highlights: [
      'Módulos com controle de acesso por papéis (RBAC)',
      'Processamento assíncrono de arquivos',
      'Trilhas de auditoria sobre operações críticas',
      'Versionamento de documentos e integração com object storage, mantendo rastreabilidade e integridade dos dados',
      'Documentação técnica e planos de implementação que reduziram retrabalho no squad'
    ]
  },
  {
    id: '4',
    name: 'Iron',
    category: 'contribution',
    company: 'MJV Technology And Innovation Ltd',
    role: 'Desenvolvedor FullStack',
    contribution: 'Participando ativamente da construção de novas funcionalidades, integrações entre front-end e back-end e melhorias contínuas no sistema. Contribuí com decisões técnicas, refatorações e otimizações visando escalabilidade, desempenho e melhor experiência do usuário.',
    technologies: ['React', 'JavaScript', 'TypeScript', 'Node.js', 'REST API', 'NestJS', 'JWT', 'Swagger', 'DBeaver'],
    highlights: [
      'Desenvolvimento e implementação de novas funcionalidades no front-end, criando interfaces responsivas e focadas em usabilidade.',
      'Implementação de melhorias na experiência do usuário (UX) com base em feedbacks internos.',
      'Criação e otimização de endpoints REST, melhorando desempenho e organização do código.',
      'Implementação e manutenção de funcionalidades no back-end, incluindo regras de negócio e validações.'
    ]
  },
  {
    id: '5',
    name: 'CNPJ Alphanumérico',
    category: 'contribution',
    company: 'MJV Technology And Innovation Ltd',
    role: 'Desenvolvedor FullStack',
    contribution: 'No projeto de CNPJ alfanumérico, atuei como FullStack, sendo responsável pela criação das telas de login, processamento e relatório, além da integração entre o front-end e o back-end, garantindo fluxo correto de dados e boa experiência do usuário.',
    technologies: ['Node.js', 'Express', 'MySQL', 'JWT', 'Swagger', 'Knex.JS', 'TypeScript', 'Socket.IO'],
    highlights: [
      'Implementação da tela de login, com validação de campos e integração com autenticação do back-end.',
      'Desenvolvimento da tela de processamento, permitindo envio de dados e acompanhamento do status do processamento.',
      'Tratamento de estados da aplicação (loading, sucesso e erro) para melhor experiência do usuário.',
      'Integração do front-end com o back-end via APIs REST, garantindo comunicação eficiente e segura.'
    ]
  },
  {
    id: '6',
    name: 'Monkeys Games | Site do estúdio e jogos indie',
    category: 'contribution',
    company: 'Monkeys Games',
    role: 'Desenvolvedor Full Stack',
    contribution: 'Desenvolvo, junto com a equipe do estúdio, a landing page (React + Vite, na Vercel) e participo da criação dos jogos indie para Roblox em Luau.',
    problem:
      'O estúdio independente precisava de presença online para divulgar seus jogos e comunidade, e de jogos prontos para publicar e monetizar no Roblox.',
    solution:
      'Desenvolvi a landing page do estúdio (React + Vite, publicada na Vercel) com catálogo de jogos, equipe e links para comunidade, e participo da criação de jogos para Roblox em Luau com Rojo: Quebre a Montanha (simulador de mineração), Monkey Island / Banana Empire (tycoon) e Wall Rush, com salvamento de dados, economia e monetização (gamepasses e produtos).',
    technologies: ['React', 'Vite', 'JavaScript', 'Vercel', 'Luau', 'Rojo', 'Roblox Studio', 'DataStore', 'GitHub'],
    highlights: [
      'Landing page responsiva do estúdio com jogos, equipe, redes sociais e Discord',
      'Jogos Roblox com código versionado em Git e sincronizado com o Studio via Rojo',
      'Sistemas de economia, progressão, salvamento e monetização nos jogos',
      'Trabalho em equipe com repositórios na organização Monkeys-Games no GitHub'
    ],
    demoUrl: 'https://monkeys-games-lp.vercel.app',
    repoUrl: 'https://github.com/Monkeys-Games/Monkeys_Games_LP',
    extraLinks: [{ label: 'Comunidade Roblox', url: 'https://www.roblox.com/pt/communities/221696572/Monkeys-Games' }]
  }
];
