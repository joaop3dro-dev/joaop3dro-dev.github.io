export const contactValues = {
  email: 'joaopedrodacruz.dev@gmail.com',
  github: 'https://github.com/joaop3dro-dev',
  githubHandle: 'joaop3dro-dev',
}

const projectLinks = {
  vendura: 'https://github.com/joaop3dro-dev/vendura',
  selvaDemo: 'https://joaop3dro-dev.github.io/selva-roasting/',
  selvaSource: 'https://github.com/joaop3dro-dev/selva-roasting',
}

export const translations = {
  pt: {
    brand: {
      initials: 'JP',
      name: 'João Pedro',
    },
    meta: {
      title: 'João Pedro | Desenvolvedor Full Stack',
      siteName: 'Portfólio de João Pedro',
      description:
        'Portfólio de João Pedro, desenvolvedor full stack que transforma necessidades em produtos digitais completos, da estrutura do sistema à experiência de uso.',
    },
    accessibility: {
      skipToContent: 'Pular para o conteúdo principal',
      homeLabel: 'João Pedro, início',
      languageToggle: 'Mudar idioma para inglês',
      openMenu: 'Abrir menu de navegação',
      closeMenu: 'Fechar menu de navegação',
    },
    navigation: {
      label: 'Navegação principal',
      items: [
        { label: 'Processo', href: '#process' },
        { label: 'Projetos', href: '#work' },
        { label: 'Decisões', href: '#decisions' },
        { label: 'Capacidades', href: '#capabilities' },
        { label: 'Sobre', href: '#about' },
        { label: 'Contato', href: '#contact' },
      ],
    },
    hero: {
      eyebrow: 'Desenvolvedor full stack',
      title: 'Transformo necessidades em produtos digitais completos.',
      support:
        'Cuido tanto da estrutura que mantém o sistema funcionando quanto da experiência que o cliente vê e utiliza.',
      note: 'Regras, dados, interfaces e publicação conectados em um único processo.',
      primaryAction: 'Ver trabalhos selecionados',
      secondaryAction: 'Falar sobre um projeto',
      indexLabel: 'Resumo dos trabalhos selecionados',
      indexTitle: 'Trabalhos selecionados',
      projects: [
        { name: 'Vendura', description: 'Sistema de comércio digital' },
        { name: 'Selva Roasting', description: 'Experiência digital de marca' },
      ],
    },
    flow: {
      eyebrow: 'Processo',
      title: 'Da necessidade ao produto',
      intro:
        'Construir um produto completo é conectar decisões que começam antes do código e continuam até o uso. Selecione uma etapa para entender como cada parte contribui.',
      navigationLabel: 'Etapas da necessidade ao produto',
      stepAriaPrefix: 'Ver etapa:',
      proofLabel: 'Na prática',
      steps: [
        {
          title: 'Necessidade',
          kicker: 'Ponto de partida',
          heading: 'Entender antes de construir.',
          description:
            'Começo pelo problema, pelas pessoas envolvidas e pelo resultado que precisa ser alcançado.',
          proof: 'Contexto, escopo e prioridades.',
        },
        {
          title: 'Regras',
          kicker: 'Comportamento do produto',
          heading: 'Transformar decisões em caminhos claros.',
          description:
            'Defino quem pode fazer o quê, quando o processo continua e como o produto deve responder às exceções.',
          proof: 'Regras de negócio, permissões e validações.',
        },
        {
          title: 'Dados e serviços',
          kicker: 'Estrutura que sustenta',
          heading: 'Organizar informações e ações.',
          description:
            'Estruturo os dados e as conexões que sustentam o produto, preservam registros e processam ações com consistência.',
          proof: 'Dados relacionais, APIs, transações e integrações.',
        },
        {
          title: 'Interface',
          kicker: 'Ponto de contato',
          heading: 'Tornar cada ação compreensível.',
          description:
            'Traduzo os fluxos em telas, ações e mensagens que as pessoas conseguem compreender e utilizar.',
          proof: 'React, Next.js, componentes semânticos e layout responsivo.',
        },
        {
          title: 'Experiência',
          kicker: 'Produto em uso',
          heading: 'Revisar o conjunto, não só as partes.',
          description:
            'Reviso o produto para que ele funcione em diferentes telas, idiomas e formas de navegação.',
          proof: 'Acessibilidade, internacionalização, desempenho, testes e publicação.',
        },
      ],
    },
    work: {
      eyebrow: 'Trabalhos selecionados',
      title: 'Produtos completos, do sistema à experiência.',
      intro:
        'Vendura e Selva Roasting mostram partes complementares do mesmo trabalho. Em ambos, cada decisão contribui para uma experiência clara, confiável e coerente.',
      labels: {
        context: 'O desafio',
        responsibility: 'Meu trabalho',
        outcomes: 'O que exigiu mais cuidado',
        currentState: 'Estado atual',
        technical: 'Evidência técnica',
      },
      projects: [
        {
          title: 'Vendura',
          type: 'Sistema de comércio digital',
          status: 'Em desenvolvimento',
          summary:
            'A base de um sistema de comércio digital que organiza catálogo, carrinho, descontos, estoque e pedidos. O foco é manter cada compra coerente e separar com clareza os dados de cada cliente.',
          context:
            'Uma compra reúne várias regras em uma única ação. O produto precisa estar disponível, o desconto deve ser válido, o endereço precisa ser preservado e o pedido não pode ficar pela metade.',
          responsibility:
            'Planejei os dados, implementei as regras de acesso e compra, conectei as operações por serviços web, documentei os recursos e criei testes para os fluxos mais sensíveis.',
          outcomes: [
            'Fazer pedido, estoque e cupom mudarem juntos, evitando registros incompletos quando uma etapa falha.',
            'Impedir que uma conta consulte ou altere carrinhos, endereços e pedidos de outra pessoa.',
            'Preservar no pedido o endereço e o preço do momento da compra, mesmo quando os dados originais mudam.',
            'Restaurar o estoque corretamente quando um pedido é cancelado.',
          ],
          currentState:
            'O serviço está em desenvolvimento. O código e a documentação estão públicos, mas ainda não há interface de compra nem ambiente publicado. O desenvolvimento local usa SQLite.',
          technical: [
            'Python',
            'Django 6',
            'Django REST Framework',
            'JWT em cookies HttpOnly',
            'Transações',
            'OpenAPI',
            'Redis configurado',
            '14 testes críticos',
          ],
          actions: [
            {
              label: 'Ver código',
              href: projectLinks.vendura,
              primary: true,
              ariaLabel: 'Ver código do Vendura no GitHub, abre em nova guia',
            },
          ],
          visual: {
            type: 'vendura',
            label: 'Fluxo de catálogo, carrinho e pedido do Vendura',
            title: 'Fluxo de compra',
            status: 'Regras ativas',
            cart: 'Carrinho',
            cartValue: '2 itens selecionados',
            checks: ['Acesso confirmado', 'Estoque verificado', 'Cupom validado'],
            resultLabel: 'Resultado',
            result: 'Pedido coerente',
          },
        },
        {
          title: 'Selva Roasting',
          type: 'Experiência digital de marca',
          status: 'Demonstração publicada',
          summary:
            'Um site bilíngue para uma marca fictícia de cafés especiais. A experiência apresenta a oferta com clareza, organiza a narrativa da marca e guia o visitante até a próxima ação.',
          context:
            'Um produto com forte apelo visual também precisa explicar sua proposta rapidamente. A experiência deve manter clareza, identidade e facilidade de uso em qualquer tela.',
          responsibility:
            'Defini a hierarquia do conteúdo, desenvolvi a interface responsiva, adaptei a navegação para português e inglês, cuidei dos estados de interação e publiquei a versão estática.',
          outcomes: [
            'Organizar a informação para que a oferta seja entendida antes da próxima ação.',
            'Manter o ritmo visual e a legibilidade em celulares, tablets e telas maiores.',
            'Criar rotas localizadas e versões naturais do conteúdo em cada idioma.',
            'Garantir navegação clara, foco visível e interações compreensíveis por teclado.',
          ],
          currentState:
            'A Selva Roasting é uma marca fictícia e o formulário é demonstrativo. O site apresenta a experiência, mas não processa compras nem envia dados para um serviço.',
          technical: [
            'Next.js',
            'React',
            'Tailwind CSS',
            'Rotas localizadas',
            'HTML semântico',
            'Exportação estática',
            'GitHub Pages',
          ],
          actions: [
            {
              label: 'Ver demonstração',
              href: projectLinks.selvaDemo,
              primary: true,
              ariaLabel: 'Ver demonstração da Selva Roasting, abre em nova guia',
            },
            {
              label: 'Ver código',
              href: projectLinks.selvaSource,
              primary: false,
              ariaLabel: 'Ver código da Selva Roasting no GitHub, abre em nova guia',
            },
          ],
          visual: {
            type: 'selva',
            label: 'Página inicial da Selva Roasting com destaque para cafés especiais',
            brand: 'Selva Roasting',
            navAction: 'Assinar',
            kicker: 'Café de origem',
            headline: 'Café que lembra de onde veio.',
            support: 'Microlotes apresentados com identidade, contexto e uma oferta fácil de entender.',
            origins: ['Origem', 'Processo', 'Planos'],
          },
        },
      ],
    },
    decisions: {
      eyebrow: 'Como tomo decisões',
      title: 'Cada escolha precisa resolver um problema real.',
      intro:
        'Ferramentas são meios. Primeiro observo o que pode dar errado, o que precisa permanecer simples e qual consequência cada escolha traz.',
      navigationLabel: 'Decisões dos projetos',
      decisionAriaPrefix: 'Ver decisão:',
      labels: {
        problem: 'Problema',
        decision: 'Decisão',
        reason: 'Motivo',
        result: 'Consequência e limite',
        technical: 'Detalhe técnico',
      },
      items: [
        {
          project: 'Vendura',
          title: 'Uma compra precisa terminar por inteiro',
          problem:
            'Confirmar uma compra altera pedido, estoque e cupom. Se apenas uma parte for salva, os dados deixam de representar o que aconteceu.',
          choice:
            'Tratar essas mudanças como uma única operação e interromper o processo quando uma regra falha.',
          reason: 'Nenhuma etapa deve parecer concluída se as demais não puderem acompanhar.',
          result:
            'O fluxo reduz registros inconsistentes. Compras simultâneas exigem um banco compatível com bloqueio de registros.',
          technical: 'transaction.atomic(), select_for_update(), F() e serviços de domínio.',
        },
        {
          project: 'Vendura',
          title: 'Cada cliente acessa apenas o que lhe pertence',
          problem:
            'Carrinhos, endereços e pedidos carregam informações pessoais e não podem depender apenas da interface para permanecer privados.',
          choice:
            'Aplicar regras de propriedade no serviço e manter tokens de acesso fora do alcance do código da página.',
          reason: 'Ocultar um botão não protege dados. A restrição precisa existir onde a operação é executada.',
          result:
            'Os recursos ficam separados por conta. A integração exige configuração cuidadosa de cookies, sessão e origens permitidas.',
          technical: 'Consultas por proprietário, permissões e JWT em cookies HttpOnly.',
        },
        {
          project: 'Selva Roasting',
          title: 'A oferta precisa ser entendida antes da ação',
          problem:
            'Uma página atraente pode falhar se o visitante não entende o produto ou não sabe para onde seguir.',
          choice:
            'Organizar conteúdo, contraste e ritmo visual para apresentar primeiro a proposta e depois a história da marca.',
          reason: 'A interface deve ajudar a leitura, não competir com ela.',
          result:
            'A navegação ganha uma sequência clara em diferentes telas. Cada idioma ainda pede revisão editorial própria.',
          technical: 'Seções semânticas, layout responsivo, rotas localizadas e conteúdo bilíngue.',
        },
        {
          project: 'Selva Roasting',
          title: 'Conteúdo estável pode ser publicado de forma simples',
          problem:
            'O conteúdo muda pouco e precisa ser entregue de forma direta e confiável.',
          choice: 'Gerar páginas estáticas e publicar apenas os arquivos finais.',
          reason: 'Apresentar esse conteúdo não exige processamento permanente em um servidor.',
          result:
            'A publicação fica simples. Cada atualização exige uma nova geração e publicação do site.',
          technical: 'Exportação estática do Next.js e GitHub Pages.',
        },
      ],
    },
    capabilities: {
      eyebrow: 'Capacidades',
      title: 'O que conecto em cada entrega.',
      intro:
        'Cada projeto pede ferramentas diferentes. O compromisso permanece: entender a necessidade, tomar decisões claras e entregar algo que possa ser usado e mantido.',
      groups: [
        {
          title: 'Lógica e dados',
          description:
            'Transformo regras do negócio em comportamentos previsíveis e organizo informações para reduzir erros e preservar o que importa.',
          items: [
            'Regras claras para operações e exceções',
            'Acesso conforme cada tipo de usuário',
            'Dados consistentes e fluxos críticos testados',
          ],
          technical: 'Python, Django, Django REST Framework, JWT, bancos relacionais e Redis.',
        },
        {
          title: 'Interface e experiência',
          description:
            'Construo interfaces que explicam o que a pessoa pode fazer e continuam claras em diferentes telas, idiomas e formas de navegação.',
          items: [
            'Hierarquia visual que orienta a leitura',
            'Layouts responsivos e áreas de toque adequadas',
            'Interações acessíveis e conteúdo localizado',
          ],
          technical: 'React, Next.js, JavaScript, HTML, CSS e Tailwind CSS.',
        },
        {
          title: 'Integração e entrega',
          description:
            'Conecto telas e serviços, organizo o ambiente de trabalho e preparo o produto para publicação e manutenção.',
          items: [
            'Comunicação clara entre interfaces e serviços',
            'Ambientes reproduzíveis e código versionado',
            'Publicação automatizada com atenção ao desempenho',
          ],
          technical: 'APIs REST, Git, GitHub Actions, GitHub Pages e Vite.',
        },
      ],
    },
    about: {
      eyebrow: 'Sobre',
      title: 'Clareza antes da ferramenta.',
      paragraphs: [
        'Sou João Pedro, desenvolvedor full stack. Gosto de entender o que precisa funcionar antes de escolher como construir.',
        'Meu trabalho conecta regras, dados, interface e publicação para que o produto seja claro para quem usa e sustentável para quem mantém.',
      ],
      principles: [
        { title: 'Entender', description: 'Começar pelo contexto e pelo resultado esperado.' },
        { title: 'Explicar', description: 'Tomar decisões que possam ser justificadas com clareza.' },
        { title: 'Entregar', description: 'Ser honesto sobre o que existe e o que ainda precisa evoluir.' },
      ],
    },
    contact: {
      eyebrow: 'Contato',
      title: 'Vamos transformar uma necessidade em um produto claro e funcional.',
      paragraph:
        'Se você precisa criar uma aplicação, organizar regras importantes ou melhorar a experiência de um site, envie uma mensagem. Posso entender o contexto e conversar sobre o próximo passo.',
      emailLabel: 'E-mail',
      githubLabel: 'GitHub',
      githubAriaLabel: 'Ver perfil de João Pedro no GitHub, abre em nova guia',
    },
    footer: {
      copyright: '© 2026 João Pedro',
      statement: 'Produtos digitais pensados como um todo.',
      backToTop: 'Voltar ao topo',
    },
  },
  en: {
    brand: {
      initials: 'JP',
      name: 'João Pedro',
    },
    meta: {
      title: 'João Pedro | Full-Stack Developer',
      siteName: "João Pedro's Portfolio",
      description:
        "João Pedro's portfolio. Full-stack development that turns real needs into complete digital products, from system structure to user experience.",
    },
    accessibility: {
      skipToContent: 'Skip to main content',
      homeLabel: 'João Pedro, home',
      languageToggle: 'Switch language to Portuguese',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
    },
    navigation: {
      label: 'Primary navigation',
      items: [
        { label: 'Process', href: '#process' },
        { label: 'Work', href: '#work' },
        { label: 'Decisions', href: '#decisions' },
        { label: 'Capabilities', href: '#capabilities' },
        { label: 'About', href: '#about' },
        { label: 'Contact', href: '#contact' },
      ],
    },
    hero: {
      eyebrow: 'Full-stack developer',
      title: 'I turn real needs into complete digital products.',
      support:
        'I work on both the structure that keeps the system running and the experience people see and use.',
      note: 'Business rules, data, interfaces, and delivery connected through one process.',
      primaryAction: 'View selected work',
      secondaryAction: 'Discuss a project',
      indexLabel: 'Selected work overview',
      indexTitle: 'Selected work',
      projects: [
        { name: 'Vendura', description: 'Digital commerce system' },
        { name: 'Selva Roasting', description: 'Digital brand experience' },
      ],
    },
    flow: {
      eyebrow: 'Process',
      title: 'From need to product',
      intro:
        'Building a complete product means connecting decisions that begin before the code and continue through everyday use. Select a step to see how each part contributes.',
      navigationLabel: 'Steps from need to product',
      stepAriaPrefix: 'View step:',
      proofLabel: 'In practice',
      steps: [
        {
          title: 'Need',
          kicker: 'Starting point',
          heading: 'Understand before building.',
          description:
            'I begin with the problem, the people involved, and the result that needs to be achieved.',
          proof: 'Context, scope, and priorities.',
        },
        {
          title: 'Rules',
          kicker: 'Product behavior',
          heading: 'Turn decisions into clear paths.',
          description:
            'I define who can do what, when a process should continue, and how the product should respond to exceptions.',
          proof: 'Business rules, permissions, and validation.',
        },
        {
          title: 'Data and services',
          kicker: 'Supporting structure',
          heading: 'Organize information and actions.',
          description:
            'I structure the data and connections that support the product, preserve records, and process actions consistently.',
          proof: 'Relational data, APIs, transactions, and integrations.',
        },
        {
          title: 'Interface',
          kicker: 'Point of contact',
          heading: 'Make every action understandable.',
          description:
            'I turn workflows into screens, actions, and messages that people can understand and use.',
          proof: 'React, Next.js, semantic components, and responsive layouts.',
        },
        {
          title: 'Experience',
          kicker: 'Product in use',
          heading: 'Review the whole, not just the parts.',
          description:
            'I review the product so it works across screen sizes, languages, and ways of navigating.',
          proof: 'Accessibility, internationalization, performance, testing, and publishing.',
        },
      ],
    },
    work: {
      eyebrow: 'Selected work',
      title: 'Complete products, from system to experience.',
      intro:
        'Vendura and Selva Roasting show complementary parts of the same work. In both projects, every decision supports a clear, dependable, and coherent experience.',
      labels: {
        context: 'The challenge',
        responsibility: 'My work',
        outcomes: 'What required the most care',
        currentState: 'Current state',
        technical: 'Technical evidence',
      },
      projects: [
        {
          title: 'Vendura',
          type: 'Digital commerce system',
          status: 'In development',
          summary:
            "The foundation of a digital commerce system that organizes catalog, cart, discounts, inventory, and orders. Its focus is to keep each purchase coherent and clearly separate each customer's data.",
          context:
            'A purchase combines several rules in one action. The product must be available, the discount must be valid, the address must be preserved, and the order cannot be left halfway complete.',
          responsibility:
            'I planned the data, implemented access and purchase rules, connected operations through web services, documented the available resources, and created tests for sensitive workflows.',
          outcomes: [
            'Keeping the order, inventory, and coupon changes together so a failed step does not leave incomplete records.',
            "Preventing one account from viewing or changing another person's carts, addresses, or orders.",
            'Preserving the delivery address and purchase price inside the order when the original data changes.',
            'Restoring inventory correctly when an order is canceled.',
          ],
          currentState:
            'The service is in active development. Its code and documentation are public, but it does not yet have a shopping interface or a published environment. Local development uses SQLite.',
          technical: [
            'Python',
            'Django 6',
            'Django REST Framework',
            'JWT in HttpOnly cookies',
            'Transactions',
            'OpenAPI',
            'Redis configured',
            '14 critical tests',
          ],
          actions: [
            {
              label: 'View source',
              href: projectLinks.vendura,
              primary: true,
              ariaLabel: 'View Vendura source code on GitHub, opens in a new tab',
            },
          ],
          visual: {
            type: 'vendura',
            label: 'Vendura catalog, cart, and order flow',
            title: 'Purchase flow',
            status: 'Rules active',
            cart: 'Cart',
            cartValue: '2 selected items',
            checks: ['Access confirmed', 'Inventory checked', 'Coupon validated'],
            resultLabel: 'Result',
            result: 'Coherent order',
          },
        },
        {
          title: 'Selva Roasting',
          type: 'Digital brand experience',
          status: 'Published demo',
          summary:
            'A bilingual website for a fictional specialty coffee brand. The experience presents the offer clearly, organizes the brand story, and guides visitors toward the next action.',
          context:
            'A visually distinctive product still needs to explain its offer quickly. The experience must preserve clarity, identity, and ease of use on every screen size.',
          responsibility:
            'I defined the content hierarchy, developed the responsive interface, adapted navigation for Portuguese and English, refined interaction states, and published the static version.',
          outcomes: [
            'Organizing information so visitors understand the offer before taking the next action.',
            'Preserving visual rhythm and readability across phones, tablets, and larger screens.',
            'Creating localized routes and natural content for each language.',
            'Providing clear navigation, visible focus, and interactions that work with a keyboard.',
          ],
          currentState:
            'Selva Roasting is a fictional brand and its form is a demonstration. The website presents the experience, but it does not process purchases or send data to a service.',
          technical: [
            'Next.js',
            'React',
            'Tailwind CSS',
            'Localized routes',
            'Semantic HTML',
            'Static export',
            'GitHub Pages',
          ],
          actions: [
            {
              label: 'Live demo',
              href: projectLinks.selvaDemo,
              primary: true,
              ariaLabel: 'View the Selva Roasting live demo, opens in a new tab',
            },
            {
              label: 'View source',
              href: projectLinks.selvaSource,
              primary: false,
              ariaLabel: 'View Selva Roasting source code on GitHub, opens in a new tab',
            },
          ],
          visual: {
            type: 'selva',
            label: 'Selva Roasting home page highlighting specialty coffee',
            brand: 'Selva Roasting',
            navAction: 'Subscribe',
            kicker: 'Single origin coffee',
            headline: 'Coffee that remembers where it came from.',
            support: 'Small lots presented with identity, context, and an offer that is easy to understand.',
            origins: ['Origins', 'Process', 'Plans'],
          },
        },
      ],
    },
    decisions: {
      eyebrow: 'How I make decisions',
      title: 'Every choice needs to solve a real problem.',
      intro:
        'Tools are a means to an end. I first consider what can fail, what needs to remain simple, and what consequence each choice brings.',
      navigationLabel: 'Project decisions',
      decisionAriaPrefix: 'View decision:',
      labels: {
        problem: 'Problem',
        decision: 'Decision',
        reason: 'Reason',
        result: 'Outcome and limit',
        technical: 'Technical detail',
      },
      items: [
        {
          project: 'Vendura',
          title: 'A purchase needs to finish as one complete action',
          problem:
            'Confirming a purchase changes the order, inventory, and coupon. If only one part is saved, the data no longer represents what happened.',
          choice: 'Treat these changes as one operation and stop the process when a rule fails.',
          reason: 'No step should appear complete when the others cannot follow.',
          result:
            'The workflow reduces inconsistent records. Simultaneous purchases require a database that supports record locking.',
          technical: 'transaction.atomic(), select_for_update(), F(), and domain services.',
        },
        {
          project: 'Vendura',
          title: 'Each customer accesses only what belongs to them',
          problem:
            'Carts, addresses, and orders contain personal information and cannot rely on the interface alone to remain private.',
          choice:
            'Enforce ownership rules in the service and keep access tokens away from page scripts.',
          reason: 'Hiding a button does not protect data. The restriction must exist where the operation runs.',
          result:
            'Resources remain separated by account. Integration requires careful cookie, session, and allowed origin configuration.',
          technical: 'Owner-scoped queries, permissions, and JWT in HttpOnly cookies.',
        },
        {
          project: 'Selva Roasting',
          title: 'The offer needs to be understood before the action',
          problem:
            'An attractive page can still fail when visitors do not understand the product or know where to go next.',
          choice:
            'Organize content, contrast, and visual rhythm to present the offer first and the brand story afterward.',
          reason: 'The interface should support the reading experience, not compete with it.',
          result:
            'The page gains a clear sequence across screen sizes. Each language still needs its own editorial review.',
          technical: 'Semantic sections, responsive layouts, localized routes, and bilingual content.',
        },
        {
          project: 'Selva Roasting',
          title: 'Stable content can be published simply',
          problem: 'The content changes infrequently and needs to be delivered directly and reliably.',
          choice: 'Generate static pages and publish only the final files.',
          reason: 'Presenting this content does not require permanent server processing.',
          result:
            'Publishing stays simple. Each update requires a new build and publication of the website.',
          technical: 'Next.js static export and GitHub Pages.',
        },
      ],
    },
    capabilities: {
      eyebrow: 'Capabilities',
      title: 'What I connect in each delivery.',
      intro:
        'Every project calls for different tools. The commitment stays the same: understand the need, make clear decisions, and deliver something people can use and maintain.',
      groups: [
        {
          title: 'Logic and data',
          description:
            'I turn business rules into predictable behavior and organize information to reduce errors and preserve what matters.',
          items: [
            'Clear rules for operations and exceptions',
            'Access designed for each type of user',
            'Consistent data and tested critical workflows',
          ],
          technical: 'Python, Django, Django REST Framework, JWT, relational databases, and Redis.',
        },
        {
          title: 'Interface and experience',
          description:
            'I build interfaces that explain what people can do and remain clear across screen sizes, languages, and ways of navigating.',
          items: [
            'Visual hierarchy that guides reading',
            'Responsive layouts and comfortable touch targets',
            'Accessible interactions and localized content',
          ],
          technical: 'React, Next.js, JavaScript, HTML, CSS, and Tailwind CSS.',
        },
        {
          title: 'Integration and delivery',
          description:
            'I connect screens and services, organize the working environment, and prepare the product for publishing and maintenance.',
          items: [
            'Clear communication between interfaces and services',
            'Reproducible environments and versioned code',
            'Automated publishing with attention to performance',
          ],
          technical: 'REST APIs, Git, GitHub Actions, GitHub Pages, and Vite.',
        },
      ],
    },
    about: {
      eyebrow: 'About',
      title: 'Clarity before tools.',
      paragraphs: [
        'I am João Pedro, a full-stack developer. I like to understand what needs to work before deciding how to build it.',
        'My work connects rules, data, interfaces, and delivery so the product is clear for the people using it and sustainable for the people maintaining it.',
      ],
      principles: [
        { title: 'Understand', description: 'Start with the context and the expected result.' },
        { title: 'Explain', description: 'Make decisions that can be justified clearly.' },
        { title: 'Deliver', description: 'Be honest about what exists and what still needs to evolve.' },
      ],
    },
    contact: {
      eyebrow: 'Contact',
      title: 'Let us turn a real need into a clear, useful product.',
      paragraph:
        'If you need to create an application, organize important rules, or improve a website experience, send me a message. I can learn about the context and discuss the next step with you.',
      emailLabel: 'Email',
      githubLabel: 'GitHub',
      githubAriaLabel: "View João Pedro's GitHub profile, opens in a new tab",
    },
    footer: {
      copyright: '© 2026 João Pedro',
      statement: 'Digital products considered as a whole.',
      backToTop: 'Back to top',
    },
  },
}
