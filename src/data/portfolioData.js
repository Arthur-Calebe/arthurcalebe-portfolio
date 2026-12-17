export const SOCIAL_LINKS = {
  github: 'https://github.com/Arthur-Calebe',
  linkedin: 'https://www.linkedin.com/in/arthur-calebe-a411b9319',
  instagram: 'https://www.instagram.com/arthurcalebe__/',
};

export const PORTFOLIO_COPY = {
  pt: {
    skipLink: 'Ir para o conteúdo principal',
    nav: {
      about: 'Sobre',
      projects: 'Projetos',
      skills: 'Stack',
      contact: 'Contato',
      cmdButton: 'Comandos',
      openMenu: 'Abrir menu de navegação',
      closeMenu: 'Fechar menu de navegação',
      toggleTheme: 'Alternar tema claro/escuro',
      toggleLang: 'Mudar idioma para Inglês',
    },
    hero: {
      availability: 'Aberto a oportunidades · Full-Stack & Back-end',
      roles: [
        'Engenheiro de Software Full-Stack',
        'Desenvolvedor Java & Spring Boot',
        'Desenvolvedor React & Front-end',
      ],
      headlinePre: 'Construindo produtos',
      headlineAccent: 'robustos e interfaces claras',
      headlinePost: 'da arquitetura ao detalhe visual.',
      description:
        'Sou Arthur Calebe, estudante de Engenharia de Software no IBMEC-RJ. Uno lógica sólida de back-end com Java e APIs à construção de experiências web limpas e funcionais em React.',
      ctaPrimary: 'Explorar Projetos',
      ctaSecondary: 'Console de Contato',
      shortcutHint: 'Pressione Ctrl + K para abrir a paleta de comandos',
      dossier: {
        locationLabel: 'Base',
        locationValue: 'Rio de Janeiro · IBMEC-RJ',
        focusLabel: 'Foco Principal',
        focusValue: 'Java · Spring Boot · React',
        tabs: [
          {
            id: 'profile',
            filename: 'perfil.json',
            lines: [
              '{',
              '  "nome": "Arthur Calebe",',
              '  "formacao": "Engenharia de Software @ IBMEC-RJ",',
              '  "atuacao": "Desenvolvedor Full-Stack",',
              '  "foco": ["APIs REST", "POO", "Interfaces React"],',
              '  "disponivel": true',
              '}',
            ],
          },
          {
            id: 'stack',
            filename: 'stack.config',
            lines: [
              'backend.core     = Java, POO, Spring Boot',
              'backend.data     = SQL, Modelagem Relacional',
              'frontend.ui      = React, JavaScript ES6+',
              'frontend.markup  = HTML5 Semântico, CSS3 Grid/Flex',
              'workflow.vcs     = Git, GitHub, Pull Requests',
            ],
          },
          {
            id: 'mindset',
            filename: 'filosofia.md',
            lines: [
              '# Como eu construo software',
              '',
              '- Entender o sistema por trás da interface.',
              '- Priorizar código legível, testável e manutenível.',
              '- Transformar teoria acadêmica em projetos reais.',
              '- Evoluir um commit e um desafio por vez.',
            ],
          },
        ],
      },
      metrics: [
        { value: 'IBMEC-RJ', label: 'Engenharia de Software' },
        { value: 'Full-Stack', label: 'Java + React' },
        { value: '04+', label: 'Projetos Práticos' },
      ],
    },
    about: {
      eyebrow: '01 · Trajetória & Arquitetura',
      title: 'Da fundação no código à engenharia de sistemas.',
      lead: 'Gosto de entender como as aplicações funcionam por trás das interfaces — desde a modelagem de objetos e regras de negócio até a entrega de uma UI responsiva e intuitiva.',
      pillars: [
        {
          step: '01',
          tag: 'Base Sólida',
          title: 'Fundamentos & Front-end',
          text: 'Consolidação prática em HTML5 semântico, CSS3 moderno (Grid, Flexbox, responsividade), JavaScript ES6+ e componentização em React.',
        },
        {
          step: '02',
          tag: 'Aprofundamento Atual',
          title: 'Back-end, APIs & Dados',
          text: 'Imersão contínua em Java, Programação Orientada a Objetos, arquitetura de APIs REST, bancos de dados relacionais (SQL) e Spring Boot.',
        },
        {
          step: '03',
          tag: 'Próximos Passos',
          title: 'Engenharia com Impacto',
          text: 'Transformar ideias em software concreto, colaborar em times ágeis com Git/GitHub e atuar em desafios reais que exijam qualidade técnica.',
        },
      ],
    },
    projects: {
      eyebrow: '02 · Projetos Selecionados',
      title: 'Engenharia aplicada na prática.',
      subtitle:
        'Cada projeto representa um problema real resolvido com foco em organização de código, regras de negócio e experiência do usuário. Clique para inspecionar a arquitetura.',
      filters: [
        { id: 'all', label: 'Todos (4)' },
        { id: 'fullstack', label: 'Full-Stack' },
        { id: 'web', label: 'Front-end & Web' },
        { id: 'java', label: 'Java & POO' },
      ],
      inspectLabel: 'Inspecionar Arquitetura',
      repoLabel: 'Repositório',
      modal: {
        problemTitle: 'Contexto & Objetivo',
        architectureTitle: 'Solução & Decisões Técnicas',
        highlightsTitle: 'Destaques de Implementação',
        stackTitle: 'Stack Utilizada',
        openRepo: 'Abrir Código no GitHub',
        close: 'Fechar',
      },
      items: [
        {
          id: 'essencia-do-fruto',
          category: 'web',
          year: 'Web · E-commerce',
          title: 'Essência do Fruto — Cosméticos',
          shortDesc:
            'Vitrine digital e fluxo de compras para marca de cosméticos, com catálogo organizado e envio direto do pedido via WhatsApp.',
          tags: ['HTML5', 'CSS3', 'JavaScript', 'E-commerce'],
          repoUrl: 'https://github.com/Arthur-Calebe/EssenciaDoFruto',
          mockupType: 'ecommerce',
          problem:
            'Criar uma experiência de compra direta e sem atrito para clientes de cosméticos, eliminando etapas complexas de checkout e priorizando clareza visual no catálogo.',
          solution:
            'Aplicação web leve construída com HTML semântico, CSS responsivo e JavaScript puro para gerenciamento dinâmico de carrinho e geração automática de pedido formatado para o WhatsApp.',
          highlights: [
            'Catálogo visual estruturado por categorias com foco em conversão.',
            'Carrinho interativo com cálculo de itens em tempo real no navegador.',
            'Integração direta com WhatsApp para fechamento rápido de pedido.',
          ],
        },
        {
          id: 'locadora-java',
          category: 'java',
          year: 'Back-end · POO',
          title: 'Sistema de Locadora de Veículos',
          shortDesc:
            'Motor de regras de negócio em Java simulando cadastro de frota, locação, devolução e controle operacional com Orientação a Objetos.',
          tags: ['Java', 'POO', 'Regras de Negócio'],
          repoUrl: 'https://github.com/Arthur-Calebe/LocadoraJavaPOO',
          mockupType: 'locadora',
          problem:
            'Modelar um domínio real de locação de veículos garantindo integridade de estados (disponível vs. alugado), cálculo consistente de locações e separação de responsabilidades.',
          solution:
            'Sistema estruturado em Java aplicando os pilares da Programação Orientada a Objetos: encapsulamento, herança, polimorfismo e organização modular de entidades e serviços.',
          highlights: [
            'Modelagem orientada a domínio para veículos, clientes e contratos de locação.',
            'Fluxo completo de cadastro, consulta, aluguel e gestão de disponibilidade.',
            'Código organizado para facilitar evolução futura para API REST com Spring Boot.',
          ],
        },
        {
          id: 'acb-react',
          category: 'web',
          year: 'Equipe · Refatoração',
          title: 'Associação dos Conselheiros do Brasil — ACB',
          shortDesc:
            'Refatoração completa do portal institucional da ACB em equipe, modernizando interface, componentização e arquitetura em React.',
          tags: ['React', 'JavaScript', 'Refatoração', 'Trabalho em Equipe'],
          repoUrl: 'https://github.com/luiz-divino/grupo3_PFE.2026-1.react',
          mockupType: 'acb',
          problem:
            'O portal institucional anterior apresentava estrutura defasada e difícil manutenção, prejudicando a navegação e a evolução de novas seções.',
          solution:
            'Atuação colaborativa em equipe utilizando React e fluxo de versionamento em Git/GitHub para reconstruir a interface com componentes reutilizáveis e melhor organização de rotas e layout.',
          highlights: [
            'Modernização completa da UI com foco em legibilidade institucional.',
            'Arquitetura baseada em componentes React reutilizáveis.',
            'Colaboração via Pull Requests, branches e revisão de código no GitHub.',
          ],
        },
        {
          id: 'sistema-gaap',
          category: 'fullstack',
          year: 'Equipe · IBMEC',
          title: 'Sistema GAAP — Gestão de Atletas de Alta Performance',
          shortDesc:
            'Plataforma full-stack para gestão de treinos e agendamentos de uma academia de esportes de alta performance, unindo API REST em Django e interface em React.',
          tags: ['Python', 'Django', 'DRF', 'React', 'SQLite/MySQL', 'Swagger'],
          repoUrl: 'https://github.com/Projetos-de-Extensao/PBE_26.2_8002_III',
          mockupType: 'gaap',
          problem:
            'A academia precisava centralizar o controle de treinos, agendamentos e permissões de atletas e equipe técnica, evitando processos manuais e falhas de concorrência nos registros.',
          solution:
            'Desenvolvimento de uma arquitetura full-stack com back-end em Python, Django e Django REST Framework (autenticação por token e controle de permissões por perfil), banco de dados relacional (SQLite/MySQL), documentação de API via Swagger (drf-spectacular) e front-end em React.',
          highlights: [
            'API RESTful documentada com OpenAPI/Swagger (drf-spectacular) e guia técnico em MkDocs.',
            'Autenticação baseada em tokens e controle de acesso por papéis (RBAC).',
            'Integração entre front-end React e persistência relacional com foco em integridade e concorrência.',
          ],
        },
      ],
    },
    skills: {
      eyebrow: '03 · Matriz Tecnológica',
      title: 'Ferramentas & Stack Técnica.',
      subtitle:
        'Explore por domínio ou selecione uma tecnologia para ver o que desenvolvo com ela.',
      categories: [
        { id: 'all', label: 'Toda a Stack' },
        { id: 'backend', label: 'Back-end & Dados' },
        { id: 'frontend', label: 'Front-end & UI' },
        { id: 'tools', label: 'Versionamento' },
      ],
      selectedPrefix: 'Foco aplicado:',
      items: [
        {
          id: 'java',
          name: 'Java',
          category: 'backend',
          level: 'Core Back-end',
          summary: 'Linguagem orientada a objetos, POO e base sólida para aplicações corporativas.',
          detail:
            'Uso Java para modelar regras de negócio complexas com tipagem forte, encapsulamento, herança, coleções e boas práticas de arquitetura limpa.',
          relatedProject: 'Locadora de Veículos',
        },
        {
          id: 'spring',
          name: 'Spring Boot',
          category: 'backend',
          level: 'Em Aprofundamento',
          summary: 'Construção de APIs REST, injeção de dependências e arquitetura back-end.',
          detail:
            'Aprofundando estudos na criação de endpoints RESTful, camadas Controller-Service-Repository, validações e integração com bancos relacionais.',
          relatedProject: 'Estudos Back-end & APIs',
        },
        {
          id: 'database',
          name: 'Banco de Dados (SQL)',
          category: 'backend',
          level: 'Modelagem & Queries',
          summary: 'SQL, modelagem relacional, chaves, relacionamentos e consultas eficientes.',
          detail:
            'Estruturação de tabelas normalizadas, relacionamentos 1:N / N:N e consultas SQL voltadas à consistência e integridade dos dados.',
          relatedProject: 'Back-end & Persistência',
        },
        {
          id: 'react',
          name: 'React',
          category: 'frontend',
          level: 'Front-end Principal',
          summary: 'Componentes reutilizáveis, Hooks, gerenciamento de estado e Context API.',
          detail:
            'Desenvolvimento de SPAs modulares com estado previsível, composição limpa de componentes e foco em experiência interativa fluida.',
          relatedProject: 'Portal ACB (Refatoração)',
        },
        {
          id: 'javascript',
          name: 'JavaScript',
          category: 'frontend',
          level: 'ES6+ & DOM',
          summary: 'ES6+, async/await, manipulação de DOM, eventos e lógica de interface.',
          detail:
            'Domínio de recursos modernos da linguagem para criar interações responsivas tanto em JavaScript vanilla quanto no ecossistema React.',
          relatedProject: 'Essência do Fruto & ACB',
        },
        {
          id: 'html',
          name: 'HTML5',
          category: 'frontend',
          level: 'Semântica & A11y',
          summary: 'Estrutura semântica, acessibilidade (ARIA) e organização voltada a SEO.',
          detail:
            'Marcação limpa com landmarks semânticos, hierarquia de títulos e atributos de acessibilidade para navegação por teclado e leitores de tela.',
          relatedProject: 'Essência do Fruto',
        },
        {
          id: 'css',
          name: 'CSS3',
          category: 'frontend',
          level: 'Arquitetura Visual',
          summary: 'CSS Grid, Flexbox, variáveis CSS, responsividade e micro-interações.',
          detail:
            'Construção de layouts autorais sem dependência de frameworks pesados, usando Design Tokens em custom properties e animações performáticas.',
          relatedProject: 'Este Portfólio & E-commerce',
        },
        {
          id: 'git',
          name: 'Git & GitHub',
          category: 'tools',
          level: 'Colaboração',
          summary: 'Controle de versão, branches, merges, Pull Requests e fluxo em equipe.',
          detail:
            'Gerenciamento organizado de histórico com commits semânticos, resolução de conflitos e colaboração em repositórios compartilhados.',
          relatedProject: 'Todos os Repositórios',
        },
      ],
    },
    contact: {
      eyebrow: '04 · Contato Direto',
      title: 'Vamos construir algo juntos?',
      subtitle:
        'Aberto a vagas de estágio, projetos Full-Stack e conexões técnicas. Escolha um canal direto ou monte sua mensagem abaixo.',
      composer: {
        badge: 'Console de Mensagem Rápida',
        topicLabel: 'Assunto',
        topics: ['Oportunidade / Estágio', 'Projeto Full-Stack', 'Networking Técnico'],
        nameLabel: 'Seu nome',
        namePlaceholder: 'Ex: Mariana Silva (Tech Recruiter)',
        messageLabel: 'Mensagem',
        messagePlaceholder: 'Conte brevemente sobre a vaga, projeto ou conversa...',
        copyButton: 'Copiar Mensagem Formatada',
        sendLinkedIn: 'Enviar via LinkedIn',
        validationError: 'Preencha seu nome e uma mensagem antes de copiar ou abrir o LinkedIn.',
        copiedToast: 'Mensagem formatada copiada! Cole diretamente no chat do LinkedIn.',
      },
      channels: [
        {
          id: 'linkedin',
          title: 'LinkedIn',
          handle: 'in/arthur-calebe-a411b9319',
          desc: 'Experiência, formação no IBMEC-RJ e contato profissional direto.',
          action: 'Abrir Perfil',
          url: SOCIAL_LINKS.linkedin,
        },
        {
          id: 'github',
          title: 'GitHub',
          handle: '@Arthur-Calebe',
          desc: 'Código-fonte, commits e evolução contínua em Java e React.',
          action: 'Explorar Código',
          url: SOCIAL_LINKS.github,
        },
        {
          id: 'instagram',
          title: 'Instagram',
          handle: '@arthurcalebe__',
          desc: 'Bastidores de estudos, rotina dev e networking.',
          action: 'Seguir Perfil',
          url: SOCIAL_LINKS.instagram,
        },
      ],
      copyUrlTitle: 'Copiar link',
      copiedUrlToast: 'Link copiado para a área de transferência!',
    },
    footer: {
      quote: 'Cada linha de código é um passo rumo ao profissional que você quer se tornar.',
      madeWith: 'Feito em React com HTML semântico e CSS padrão autoral.',
      backToTop: 'Topo',
    },
    commandPalette: {
      placeholder: 'Digite um comando, seção ou projeto...',
      empty: 'Nenhum comando encontrado.',
      groupNav: 'Navegação',
      groupProjects: 'Case Studies',
      groupActions: 'Preferências & Links',
    },
  },
  en: {
    skipLink: 'Skip to main content',
    nav: {
      about: 'About',
      projects: 'Projects',
      skills: 'Stack',
      contact: 'Contact',
      cmdButton: 'Command',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      toggleTheme: 'Toggle light/dark theme',
      toggleLang: 'Switch language to Portuguese',
    },
    hero: {
      availability: 'Open to opportunities · Full-Stack & Back-end',
      roles: [
        'Full-Stack Software Engineer',
        'Java & Spring Boot Developer',
        'React & Front-end Developer',
      ],
      headlinePre: 'Engineering',
      headlineAccent: 'robust systems & clear interfaces',
      headlinePost: 'from architecture to visual polish.',
      description:
        "I'm Arthur Calebe, a Software Engineering undergraduate at IBMEC-RJ. I bridge solid back-end logic in Java and APIs with clean, functional web interfaces in React.",
      ctaPrimary: 'Explore Projects',
      ctaSecondary: 'Contact Console',
      shortcutHint: 'Press Ctrl + K to open the command palette',
      dossier: {
        locationLabel: 'Base',
        locationValue: 'Rio de Janeiro · IBMEC-RJ',
        focusLabel: 'Core Focus',
        focusValue: 'Java · Spring Boot · React',
        tabs: [
          {
            id: 'profile',
            filename: 'profile.json',
            lines: [
              '{',
              '  "name": "Arthur Calebe",',
              '  "education": "Software Engineering @ IBMEC-RJ",',
              '  "role": "Full-Stack Developer",',
              '  "focus": ["REST APIs", "OOP", "React UI"],',
              '  "available": true',
              '}',
            ],
          },
          {
            id: 'stack',
            filename: 'stack.config',
            lines: [
              'backend.core     = Java, OOP, Spring Boot',
              'backend.data     = SQL, Relational Modeling',
              'frontend.ui      = React, JavaScript ES6+',
              'frontend.markup  = Semantic HTML5, CSS3 Grid/Flex',
              'workflow.vcs     = Git, GitHub, Pull Requests',
            ],
          },
          {
            id: 'mindset',
            filename: 'mindset.md',
            lines: [
              '# How I build software',
              '',
              '- Understand the architecture behind the interface.',
              '- Favor readable, testable, maintainable code.',
              '- Turn academic theory into real-world projects.',
              '- Grow one commit and one challenge at a time.',
            ],
          },
        ],
      },
      metrics: [
        { value: 'IBMEC-RJ', label: 'Software Engineering' },
        { value: 'Full-Stack', label: 'Java + React' },
        { value: '04+', label: 'Hands-on Projects' },
      ],
    },
    about: {
      eyebrow: '01 · Journey & Architecture',
      title: 'From coding fundamentals to systems engineering.',
      lead: 'I care about understanding how applications work beneath the surface — from object modeling and business rules to responsive, intuitive interfaces.',
      pillars: [
        {
          step: '01',
          tag: 'Strong Foundation',
          title: 'Fundamentals & Front-end',
          text: 'Hands-on foundation in semantic HTML5, modern CSS3 (Grid, Flexbox, responsiveness), ES6+ JavaScript, and component-driven React UI.',
        },
        {
          step: '02',
          tag: 'Current Deep-Dive',
          title: 'Back-end, APIs & Data',
          text: 'Deepening expertise in Java, Object-Oriented Programming, REST API design, relational databases (SQL), and Spring Boot.',
        },
        {
          step: '03',
          tag: 'Next Milestone',
          title: 'Engineering with Impact',
          text: 'Turning ideas into reliable software, collaborating in agile Git/GitHub workflows, and taking on real engineering challenges.',
        },
      ],
    },
    projects: {
      eyebrow: '02 · Selected Work',
      title: 'Engineering put into practice.',
      subtitle:
        'Each project tackles a concrete problem with clean code organization, domain logic, and user experience. Click any card to inspect its architecture.',
      filters: [
        { id: 'all', label: 'All (4)' },
        { id: 'fullstack', label: 'Full-Stack' },
        { id: 'web', label: 'Front-end & Web' },
        { id: 'java', label: 'Java & OOP' },
      ],
      inspectLabel: 'Inspect Architecture',
      repoLabel: 'Repository',
      modal: {
        problemTitle: 'Context & Objective',
        architectureTitle: 'Solution & Technical Decisions',
        highlightsTitle: 'Implementation Highlights',
        stackTitle: 'Tech Stack',
        openRepo: 'Open Code on GitHub',
        close: 'Close',
      },
      items: [
        {
          id: 'essencia-do-fruto',
          category: 'web',
          year: 'Web · E-commerce',
          title: 'Essência do Fruto — Cosmetics',
          shortDesc:
            'Digital storefront and shopping flow for a cosmetics brand, featuring an organized catalog and direct WhatsApp order checkout.',
          tags: ['HTML5', 'CSS3', 'JavaScript', 'E-commerce'],
          repoUrl: 'https://github.com/Arthur-Calebe/EssenciaDoFruto',
          mockupType: 'ecommerce',
          problem:
            'Deliver a frictionless shopping experience for cosmetics buyers by removing heavy checkout barriers and keeping product discovery clean.',
          solution:
            'Lightweight web app built with semantic HTML, responsive CSS, and vanilla JavaScript for live cart state and formatted WhatsApp order generation.',
          highlights: [
            'Structured product catalog focused on clarity and conversion.',
            'Interactive client-side cart with real-time item totals.',
            'Direct WhatsApp integration for fast order completion.',
          ],
        },
        {
          id: 'locadora-java',
          category: 'java',
          year: 'Back-end · OOP',
          title: 'Vehicle Rental Management System',
          shortDesc:
            'Java business-logic engine simulating fleet registration, vehicle rentals, returns, and operational rules built with OOP.',
          tags: ['Java', 'OOP', 'Domain Logic'],
          repoUrl: 'https://github.com/Arthur-Calebe/LocadoraJavaPOO',
          mockupType: 'locadora',
          problem:
            'Model a real vehicle rental domain ensuring consistent state transitions (available vs. rented), rental pricing rules, and clear separation of concerns.',
          solution:
            'Modular Java application leveraging Object-Oriented Programming pillars — encapsulation, inheritance, polymorphism — across domain entities and services.',
          highlights: [
            'Domain-driven modeling for vehicles, customers, and rental contracts.',
            'Complete registration, search, rental, and availability lifecycle.',
            'Structured to evolve cleanly into a Spring Boot REST API.',
          ],
        },
        {
          id: 'acb-react',
          category: 'web',
          year: 'Team · Refactoring',
          title: 'Associação dos Conselheiros do Brasil — ACB',
          shortDesc:
            'Full team refactoring of the institutional ACB website, modernizing UI design, component structure, and React architecture.',
          tags: ['React', 'JavaScript', 'Refactoring', 'Teamwork'],
          repoUrl: 'https://github.com/luiz-divino/grupo3_PFE.2026-1.react',
          mockupType: 'acb',
          problem:
            'The legacy institutional portal suffered from outdated UI and rigid structure, making navigation and ongoing maintenance difficult.',
          solution:
            'Collaborative team rebuild using React and Git/GitHub workflows to deliver reusable UI components, cleaner routing, and a modern visual identity.',
          highlights: [
            'Complete UI overhaul tailored for institutional clarity.',
            'Modular architecture built around reusable React components.',
            'Team workflow with feature branches, Pull Requests, and reviews.',
          ],
        },
        {
          id: 'sistema-gaap',
          category: 'fullstack',
          year: 'Team · IBMEC',
          title: 'GAAP System — High-Performance Athlete Management',
          shortDesc:
            'Full-stack platform for managing training sessions and scheduling at a high-performance sports academy, combining a Django REST API and React UI.',
          tags: ['Python', 'Django', 'DRF', 'React', 'SQLite/MySQL', 'Swagger'],
          repoUrl: 'https://github.com/Projetos-de-Extensao/PBE_26.2_8002_III',
          mockupType: 'gaap',
          problem:
            'The academy needed to centralize training logs, scheduling, and role permissions for athletes and coaching staff, avoiding manual workflows and concurrency conflicts.',
          solution:
            'Full-stack architecture featuring a Python, Django, and Django REST Framework back-end (token authentication and role-based permissions), relational database (SQLite/MySQL), Swagger API docs (drf-spectacular), and a React front-end.',
          highlights: [
            'RESTful API documented with OpenAPI/Swagger (drf-spectacular) and MkDocs.',
            'Token-based authentication and role-based access control (RBAC).',
            'React front-end integrated with relational persistence focused on data integrity and concurrency.',
          ],
        },
      ],
    },
    skills: {
      eyebrow: '03 · Tech Matrix',
      title: 'Tools & Engineering Stack.',
      subtitle:
        'Filter by domain or select any technology to see how I apply it across projects.',
      categories: [
        { id: 'all', label: 'Full Stack' },
        { id: 'backend', label: 'Back-end & Data' },
        { id: 'frontend', label: 'Front-end & UI' },
        { id: 'tools', label: 'Version Control' },
      ],
      selectedPrefix: 'Applied focus:',
      items: [
        {
          id: 'java',
          name: 'Java',
          category: 'backend',
          level: 'Core Back-end',
          summary: 'Object-oriented language, OOP principles, and strong enterprise foundations.',
          detail:
            'Used to model business logic with strong typing, encapsulation, inheritance, collections, and clean architectural boundaries.',
          relatedProject: 'Vehicle Rental System',
        },
        {
          id: 'spring',
          name: 'Spring Boot',
          category: 'backend',
          level: 'Deepening Focus',
          summary: 'REST API development, dependency injection, and layered back-end services.',
          detail:
            'Actively building proficiency in RESTful endpoints, Controller-Service-Repository layers, validation, and relational persistence.',
          relatedProject: 'Back-end & API Studies',
        },
        {
          id: 'database',
          name: 'Databases (SQL)',
          category: 'backend',
          level: 'Modeling & Queries',
          summary: 'SQL, relational schema design, keys, relationships, and queries.',
          detail:
            'Designing normalized tables, 1:N / N:N relationships, and reliable SQL queries focused on data integrity.',
          relatedProject: 'Back-end & Persistence',
        },
        {
          id: 'react',
          name: 'React',
          category: 'frontend',
          level: 'Primary Front-end',
          summary: 'Reusable components, Hooks, state management, and Context API.',
          detail:
            'Building modular SPAs with predictable state, clean component composition, and responsive user flows.',
          relatedProject: 'ACB Portal (Refactoring)',
        },
        {
          id: 'javascript',
          name: 'JavaScript',
          category: 'frontend',
          level: 'ES6+ & DOM',
          summary: 'ES6+, async/await, DOM manipulation, events, and client-side logic.',
          detail:
            'Leveraging modern JS features for interactive interfaces both in vanilla JS and within React applications.',
          relatedProject: 'Essência do Fruto & ACB',
        },
        {
          id: 'html',
          name: 'HTML5',
          category: 'frontend',
          level: 'Semantics & A11y',
          summary: 'Semantic structure, accessibility (ARIA), and SEO-friendly markup.',
          detail:
            'Writing clean document structure with semantic landmarks, proper heading hierarchy, and keyboard accessibility.',
          relatedProject: 'Essência do Fruto',
        },
        {
          id: 'css',
          name: 'CSS3',
          category: 'frontend',
          level: 'Visual Architecture',
          summary: 'CSS Grid, Flexbox, CSS custom properties, responsiveness, and motion.',
          detail:
            'Crafting bespoke responsive interfaces without heavy CSS frameworks, powered by design tokens and smooth transitions.',
          relatedProject: 'This Portfolio & E-commerce',
        },
        {
          id: 'git',
          name: 'Git & GitHub',
          category: 'tools',
          level: 'Collaboration',
          summary: 'Version control, branching, merges, Pull Requests, and team workflows.',
          detail:
            'Maintaining clean commit histories, resolving merge conflicts, and collaborating through Pull Requests.',
          relatedProject: 'All Repositories',
        },
      ],
    },
    contact: {
      eyebrow: '04 · Direct Contact',
      title: "Let's build something together?",
      subtitle:
        'Open to internships, Full-Stack projects, and tech conversations. Pick a channel or compose your message below.',
      composer: {
        badge: 'Quick Message Console',
        topicLabel: 'Topic',
        topics: ['Internship / Job Opportunity', 'Full-Stack Project', 'Tech Networking'],
        nameLabel: 'Your name',
        namePlaceholder: 'e.g. Alex Morgan (Tech Recruiter)',
        messageLabel: 'Message',
        messagePlaceholder: 'Briefly share details about the role, project, or idea...',
        copyButton: 'Copy Formatted Message',
        sendLinkedIn: 'Message on LinkedIn',
        validationError: 'Please enter your name and a message first.',
        copiedToast: 'Formatted message copied! Paste it directly in LinkedIn chat.',
      },
      channels: [
        {
          id: 'linkedin',
          title: 'LinkedIn',
          handle: 'in/arthur-calebe-a411b9319',
          desc: 'Experience, IBMEC-RJ education, and direct professional messaging.',
          action: 'Open Profile',
          url: SOCIAL_LINKS.linkedin,
        },
        {
          id: 'github',
          title: 'GitHub',
          handle: '@Arthur-Calebe',
          desc: 'Source code, commits, and continuous progress in Java & React.',
          action: 'Explore Code',
          url: SOCIAL_LINKS.github,
        },
        {
          id: 'instagram',
          title: 'Instagram',
          handle: '@arthurcalebe__',
          desc: 'Behind-the-scenes study routine and developer journey.',
          action: 'Follow Profile',
          url: SOCIAL_LINKS.instagram,
        },
      ],
      copyUrlTitle: 'Copy link',
      copiedUrlToast: 'Link copied to clipboard!',
    },
    footer: {
      quote: 'Every line of code is one step closer to the engineer you aim to become.',
      madeWith: 'Built in React with semantic HTML and custom standard CSS.',
      backToTop: 'Top',
    },
    commandPalette: {
      placeholder: 'Type a command, section, or project...',
      empty: 'No matching commands found.',
      groupNav: 'Navigation',
      groupProjects: 'Case Studies',
      groupActions: 'Preferences & Links',
    },
  },
};
