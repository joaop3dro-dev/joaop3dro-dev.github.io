export const translations = {
  pt: {
    metaTitle: 'João Pedro | Desenvolvedor Full Stack',
    hero: {
      tag: 'Desenvolvedor Full Stack',
      title: 'João Pedro.',
      subtitle: 'Backend robusto, APIs bem estruturadas, frontend que conecta tudo.',
      paragraph1:
        'Desenvolvo aplicações completas combinando Python e frameworks como Django no backend, com APIs estruturadas em Django REST Framework, autenticação JWT e frontend em React ou Next.js estilizado com Tailwind CSS. Adapto a stack conforme a necessidade de cada projeto.',
      paragraph2:
        'Os projetos abaixo mostram CRUD, autenticação, persistência em PostgreSQL e deploy em plataformas como Render e Vercel.',
      ctaProjects: 'Ver projetos',
      ctaContact: 'Falar por e-mail',
    },
    summary: {
      title: 'Stack principal',
      subtitle: 'Tecnologias que combino conforme a necessidade de cada projeto.',
      cards: [
        {
          title: 'Python e Django REST Framework',
          description: 'construção de APIs robustas e escaláveis',
        },
        {
          title: 'JWT',
          description: 'autenticação segura em rotas protegidas',
        },
        {
          title: 'PostgreSQL',
          description: 'persistência relacional, com adaptação a outros bancos quando necessário',
        },
      ],
    },
    technical: {
      title: 'Como estruturo os sistemas.',
      cards: [
        {
          title: 'Backend',
          items: [
            'Python e frameworks como Django para estruturar a aplicação, ajustando a arquitetura conforme o projeto exige.',
            'Django REST Framework para serialização e endpoints HTTP.',
            'JWT para autenticação de acesso em rotas protegidas.',
          ],
        },
        {
          title: 'Dados e deploy',
          items: [
            'PostgreSQL como banco relacional principal, com flexibilidade para outras soluções quando o projeto pede.',
            'Docker para padronizar ambiente de desenvolvimento.',
            'Deploy em plataformas como Render e Vercel, entre outras, dependendo da stack utilizada.',
          ],
        },
        {
          title: 'Frontend',
          items: [
            'React e Next.js para construir interfaces que consomem a API.',
            'Tailwind CSS para estilização rápida e consistente, com suporte a i18n quando necessário.',
            'Telas voltadas a fluxos completos de cadastro, autenticação, listagem e atualização.',
          ],
        },
      ],
    },
    technologies: {
      title: 'Tecnologias que uso.',
      subtitle: 'Combino essas ferramentas conforme o que cada projeto pede.',
      groups: [
        {
          title: 'Backend',
          items: ['Python', 'Django', 'Django REST Framework', 'JWT'],
        },
        {
          title: 'Frontend',
          items: ['React', 'Next.js', 'JavaScript', 'HTML', 'CSS', 'Tailwind CSS', 'i18n'],
        },
        {
          title: 'Infraestrutura e deploy',
          items: ['Docker', 'Vercel', 'Render', 'PostgreSQL'],
        },
        {
          title: 'Versionamento e publicação',
          items: ['Git', 'GitHub', 'GitHub Pages'],
        },
      ],
    },
    about: {
      title: 'Backend sólido, frontend que entrega experiência completa.',
      paragraph1:
        'Trabalho com Python, Django e Django REST Framework para construir APIs com rotas claras, autenticação JWT e integração com bancos relacionais como PostgreSQL, adaptando as ferramentas conforme a necessidade de cada projeto.',
      paragraph2:
        'No frontend, uso React, Next.js e Tailwind CSS para consumir essas APIs e entregar interfaces completas, com fluxos de cadastro, autenticação, listagem e atualização de dados.',
    },
    projects: {
      intro:
        'Projetos que mostram como aplico esse conhecimento na prática, com decisões técnicas pensadas para cada contexto.',
      items: [
        {
          title: 'Sistema de Tarefas',
          description:
            'CRUD de tarefas com backend em Django REST Framework, autenticação via JWT e frontend em React consumindo a API.',
          tags: ['Django REST Framework', 'JWT', 'React', 'Tailwind CSS'],
          accent: 'from-cyan-500/20 to-sky-500/5',
          href: 'https://github.com/joaop3dro-dev/task_manager',
          details: [
            'Rotas protegidas com autenticação por token.',
            'Interface consumindo API real para criar, editar, listar e concluir tarefas.',
            'Separação clara entre camada de API, autenticação e UI.',
          ],
        },
        {
          title: 'Selva Roasting',
          description:
            'Landing page para uma empresa de torra de café, construída com Next.js e Tailwind CSS, com foco em conversão e apresentação direta da proposta.',
          tags: ['Next.js', 'Tailwind CSS', 'Landing page', 'Conversão'],
          accent: 'from-emerald-500/20 to-lime-500/5',
          href: 'https://joaop3dro-dev.github.io/selva-roasting/',
          previewUrl: 'https://joaop3dro-dev.github.io/selva-roasting/',
          previewLabel: 'Preview ao vivo',
          details: [
            'Estrutura pensada para destacar a oferta e conduzir a navegação até a conversão.',
            'Layout responsivo com foco em leitura rápida e hierarquia visual.',
            'Construída com Next.js e Tailwind CSS.',
          ],
        },
        {
          title: 'Sistema de Estoque',
          description:
            'Controle de estoque com backend em Django, frontend em React e PostgreSQL para persistência de produtos, entradas e saídas.',
          tags: ['Django', 'React', 'PostgreSQL', 'Tailwind CSS'],
          accent: 'from-amber-500/20 to-orange-500/5',
          href: 'https://github.com/joaop3dro-dev/django-stock-system',
          details: [
            'Fluxo de cadastro e movimentação de produtos conectado ao backend.',
            'Persistência em PostgreSQL com foco em consistência dos dados.',
            'Interface orientada à operação de estoque, não apenas à visualização.',
          ],
        },
      ],
    },
    contact: {
      title: 'Aberto para trabalho em backend, frontend ou fullstack.',
      paragraph: 'Adapto a stack conforme o que o projeto pede. E-mail e GitHub abaixo para contato direto.',
    },
    footer: 'Backend com Python e Django • APIs REST • React e Next.js',
    contacts: {
      email: 'E-mail',
      github: 'GitHub',
    },
  },
  en: {
    metaTitle: 'João Pedro | Full Stack Developer',
    hero: {
      tag: 'Full Stack Developer',
      title: 'João Pedro.',
      subtitle: 'Solid backend, well-structured APIs, frontend that ties it all together.',
      paragraph1:
        'I build complete applications combining Python and frameworks like Django on the backend, with APIs structured in Django REST Framework, JWT authentication, and React or Next.js on the frontend, styled with Tailwind CSS. I adapt the stack to what each project needs.',
      paragraph2:
        'The projects below show CRUD, authentication, PostgreSQL persistence, and deployment on platforms like Render and Vercel.',
      ctaProjects: 'View projects',
      ctaContact: 'Get in touch by email',
    },
    summary: {
      title: 'Core stack',
      subtitle: 'Technologies I combine depending on the project.',
      cards: [
        {
          title: 'Python and Django REST Framework',
          description: 'building robust, scalable APIs',
        },
        {
          title: 'JWT',
          description: 'secure authentication on protected routes',
        },
        {
          title: 'PostgreSQL',
          description: 'relational persistence, adaptable to other databases when needed',
        },
      ],
    },
    technical: {
      title: 'How I structure systems.',
      cards: [
        {
          title: 'Backend',
          items: [
            'Python and frameworks like Django to structure the application, adjusting the architecture to fit each project.',
            'Django REST Framework for serialization and HTTP endpoints.',
            'JWT for authentication on protected routes.',
          ],
        },
        {
          title: 'Data and deployment',
          items: [
            'PostgreSQL as the main relational database, with flexibility for other solutions when needed.',
            'Docker to standardize the development environment.',
            'Deployment on platforms like Render and Vercel, among others, depending on the stack.',
          ],
        },
        {
          title: 'Frontend',
          items: [
            'React and Next.js to build interfaces that consume the API.',
            'Tailwind CSS for fast, consistent styling, with i18n support when needed.',
            'Screens built around full flows: registration, authentication, listing, and updates.',
          ],
        },
      ],
    },
    technologies: {
      title: 'Technologies I use.',
      subtitle: 'I combine these tools depending on what each project requires.',
      groups: [
        {
          title: 'Backend',
          items: ['Python', 'Django', 'Django REST Framework', 'JWT'],
        },
        {
          title: 'Frontend',
          items: ['React', 'Next.js', 'JavaScript', 'HTML', 'CSS', 'Tailwind CSS', 'i18n'],
        },
        {
          title: 'Infrastructure and deployment',
          items: ['Docker', 'Vercel', 'Render', 'PostgreSQL'],
        },
        {
          title: 'Version control and publishing',
          items: ['Git', 'GitHub', 'GitHub Pages'],
        },
      ],
    },
    about: {
      title: 'Solid backend, frontend that delivers a complete experience.',
      paragraph1:
        'I work with Python, Django, and Django REST Framework to build APIs with clear routes, JWT authentication, and integration with relational databases like PostgreSQL, adapting the tools to what each project requires.',
      paragraph2:
        'On the frontend, I use React, Next.js, and Tailwind CSS to consume those APIs and deliver complete interfaces, with registration, authentication, listing, and data update flows.',
    },
    projects: {
      intro:
        'Projects that show how I apply this in practice, with technical decisions tailored to each context.',
      items: [
        {
          title: 'Task Manager',
          description:
            'Task CRUD with a Django REST Framework backend, JWT authentication, and a React frontend consuming the API.',
          tags: ['Django REST Framework', 'JWT', 'React', 'Tailwind CSS'],
          accent: 'from-cyan-500/20 to-sky-500/5',
          href: 'https://github.com/joaop3dro-dev/task_manager',
          details: [
            'Protected routes with token authentication.',
            'Interface consuming a real API to create, edit, list, and complete tasks.',
            'Clear separation between the API layer, authentication, and UI.',
          ],
        },
        {
          title: 'Selva Roasting',
          description:
            'Landing page for a coffee roasting company, built with Next.js and Tailwind CSS, with a focus on conversion and a direct presentation of the offer.',
          tags: ['Next.js', 'Tailwind CSS', 'Landing page', 'Conversion'],
          accent: 'from-emerald-500/20 to-lime-500/5',
          href: 'https://joaop3dro-dev.github.io/selva-roasting/',
          previewUrl: 'https://joaop3dro-dev.github.io/selva-roasting/',
          previewLabel: 'Live preview',
          details: [
            'Structure designed to highlight the offer and guide users toward conversion.',
            'Responsive layout focused on quick reading and clear visual hierarchy.',
            'Built with Next.js and Tailwind CSS.',
          ],
        },
        {
          title: 'Inventory System',
          description:
            'Inventory control with a Django backend, React frontend, and PostgreSQL for persisting products, inflows, and outflows.',
          tags: ['Django', 'React', 'PostgreSQL', 'Tailwind CSS'],
          accent: 'from-amber-500/20 to-orange-500/5',
          href: 'https://github.com/joaop3dro-dev/django-stock-system',
          details: [
            'Product registration and movement flow connected to the backend.',
            'PostgreSQL persistence focused on data consistency.',
            'Interface built for inventory operations, not just visualization.',
          ],
        },
      ],
    },
    contact: {
      title: 'Open to backend, frontend, or full stack work.',
      paragraph: 'I adapt the stack to what the project needs. Email and GitHub below for direct contact.',
    },
    footer: 'Backend with Python and Django • REST APIs • React and Next.js',
    contacts: {
      email: 'Email',
      github: 'GitHub',
    },
  },
}
