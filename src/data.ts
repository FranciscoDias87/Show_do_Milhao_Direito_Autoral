import { MilhaoQuestion } from './types';

export const MILHAO_QUESTIONS: MilhaoQuestion[] = [
  {
    id: 'l1',
    level: 1,
    prize: 'R$ 500',
    type: 'multiple',
    category: 'moral',
    title: 'A Base do Direito Autoral na Era Digital',
    scenario: 'Você quer iniciar seu treinamento técnico entendendo a proteção legal das obras. Segundo a Aula 07, o papel do Direito Autoral no ambiente digital é primordialmente qual?',
    options: [
      'Proteger apenas mídias físicas antigas, uma vez que na internet todas as mídias são livres e compartilhadas sem regras judiciais.',
      'Assegurar que os criadores intelectuais sejam reconhecidos por seu trabalho, independentemente de onde suas obras sejam distribuídas, estimulando a inovação.',
      'Garantir que governos tenham autoridade para confiscar o código de sistemas operacionais e redistribuí-los arbitrariamente.',
      'Proibir permanentemente a inspiração recíproca ou de design benchmarking entre desenvolvedores e interfaces.'
    ],
    correctAnswerIndex: 1,
    explanation: 'Excelente! Conforme a Aula 07, o direito autoral na era digital protege e preserva criações intelectuais, garantindo o reconhecimento dos criadores independente de onde sejam compartilhadas.'
  },
  {
    id: 'l2',
    level: 2,
    prize: 'R$ 1.000',
    type: 'multiple',
    category: 'moral',
    title: 'A Perpétua Ligação do Autor e sua Obra',
    scenario: 'No Figma, você cria uma animação complexa e icônica para um botão de checkout. Mais tarde, você cede totalmente os frutos comerciais (patrimoniais) desse layout. Qual o status dos seus Direitos Morais?',
    options: [
      'Os Direitos Morais extinguem-se imediatamente com a venda comercial do direito patrimonial.',
      'Os Direitos Morais permanecem eternamente com seu criador, sendo únicos, irrevogáveis, inseparáveis e totalmente irrenunciáveis.',
      'Eles passam a pertencer ao cliente comprador, que pode renomear a autoria intelectual com a assinatura de seu próprio designer corporativo.',
      'Qualquer outra agência ganha o direito de se denominar autora original da estrutura intelectual.'
    ],
    correctAnswerIndex: 1,
    explanation: 'Certa resposta! A Aula 07 deixa explícito que o Direito Moral confere o reconhecimento perpétuo de autoria. Ele é único, inseparável e irrevogável, continuando com o autor mesmo após negociação patrimonial.'
  },
  {
    id: 'l3',
    level: 3,
    prize: 'R$ 2.000',
    type: 'multiple',
    category: 'patrimonial',
    title: 'Exploração Comercial e Financeira',
    scenario: 'Uma agência de turismo digital deseja utilizar seu pacote de diagramas e fluxos de UI/UX para implementar no sistema deles e licenciá-los. Qual Vertente do Direito Autoral você aciona para cobrar royalties e negociar contratos financeiros?',
    options: [
      'O Direito Moral de Integridade.',
      'O Histórico Acessível e Editável das Obras de Arte.',
      'O Direito Patrimonial, pois diz respeito ao controle sobre a utilização econômica da obra e obtenção de benefícios financeiros correspondentes.',
      'O registro público e geral de marcas exclusivas do Mercosul.'
    ],
    correctAnswerIndex: 2,
    explanation: 'Certa resposta! O Direito Patrimonial (Aula 07) é o aspecto tangível e voltado para economia, que confere controle financeiro exclusivo para autorizar ou proibir utilidades comerciais.'
  },
  {
    id: 'l4',
    level: 4,
    prize: 'R$ 4.000',
    type: 'multiple',
    category: 'moral',
    title: 'Os Três Pilares do Direito Moral',
    scenario: 'Para estar em total conformidade no desenvolvimento técnico e jurídico, você quer detalhar as implicações diretas do Direito Moral. De acordo com a Aula 07, quais são as as ramificações essenciais desse direito?',
    options: [
      'Direito de Venda Direta, Direito de Royalty Recorrente e Direito de Franquia.',
      'Direito à Autoria (reconhecimento), Direito à Integridade (proteção contra alterações na reputação) e Direito à Divulgação (decisão sobre tornar pública).',
      'Direito de Cópia Livre, Direito de Engenharia Reversa e Direito de Redistribuição Ilimitada.',
      'Direito de Registro Nacional, Direito de Distribuição Internacional e Contrato de Licença Única.'
    ],
    correctAnswerIndex: 1,
    explanation: 'Correto! A Aula 07 aponta que o Direito Moral inclui: autoria (reconhecimento), integridade da obra (proteção a modificações ruins à reputação) e divulgação (decisão sobre revelar a criação ao público).'
  },
  {
    id: 'l5',
    level: 5,
    prize: 'R$ 8.000',
    type: 'discursive',
    category: 'moral',
    title: 'Caso Prático: O Dilema da Alteração do Layout',
    scenario: 'Caso Prático: O designer de UI/UX Roberto desenvolveu layouts e componentes incríveis para um portal de RH. O cliente comprou legalmente os Direitos Patrimoniais da interface. Meses depois, para poupar trabalho técnico, os desenvolvedores do cliente desfiguraram o layout das telas, mudando drasticamente espaçamentos e distorcendo elementos, além de remover os créditos de Roberto. Roberto ficou chateado e acionou a empresa alegando danos ao seu Direito Moral. Analise esse cenário com base na Aula 07: Roberto tem direito de intervir mesmo tendo vendido o Direito Patrimonial? Que implicações morais foram feridas?',
    discursiveKeywords: ['moral', 'integridade', 'autoria', 'irrenunciável'],
    discursiveModelAnswer: 'Sim, Roberto tem pleno direito de intervir. Conforme a Aula 07, o Direito Moral é perpétuo, inseparável e irrenunciável, permanecendo com o autor de forma indissociável. Ao alterar distorcidamente o layout e remover os créditos, a empresa violou o Direito à Integridade (proteção de modificações que ferem sua reputação) e o Direito à Autoria (direito de ter o nome associado à criação de design), ambos constituintes das garantias morais de Roberto pela LDA.',
    explanation: 'Análise de Direitos Morais (Aula 07): Os direitos morais nos dão escudo de autoria e integridade mesmo após cessão financeira das obras. Excelente resposta académica!'
  },
  {
    id: 'l6',
    level: 6,
    prize: 'R$ 16.000',
    type: 'multiple',
    category: 'registro',
    title: 'Garantias no Desenvolvimento UI/UX',
    scenario: 'Sob a perspectiva de carreira profissional, como o respeito e o correto entendimento das atribuições de direitos autorais ajudam o designer no mercado criativo moderno?',
    options: [
      'Garante que o designer possa cobrar indenização por via de processos rápidos contra qualquer pessoa que olhe seu perfil do GitHub.',
      'Evita que o desenvolvedor tenha que assinar contratos formais escritos, vivendo apenas de acordos diretos bilaterais informais e orais nas ligas digitais.',
      'Permite ao profissional gerir sua carreira de forma especializada, construindo portfólio de autoria autêntica, garantindo reputação e conduzindo negociações contratuais equitativas.',
      'Torna obrigatória a exclusão de qualquer referencial de terceiros do projeto, extinguindo os processos de inspiração e mockup rápido no portfólio.'
    ],
    correctAnswerIndex: 2,
    explanation: 'Certa resposta! A Aula 07 mostra que entender e valorizar esses direitos capacita os designers a estruturar portfólios, validar suas autoria, gerir habilidades e negociar termos comerciais justos.'
  },
  {
    id: 'l7',
    level: 7,
    prize: 'R$ 32.000',
    type: 'multiple',
    category: 'registro',
    title: 'O Escudo de Proteção Prática',
    scenario: 'Durante o codesign de uma interface, o time discute sobre a proteção de layout. A atribuição do direito autoral inicial ocorre de modo automático ao criar o software ou as ilustrações. Por que, de acordo com a Aula 08, esse reconhecimento automático "não é totalmente suficiente por si só"?',
    options: [
      'Porque a lei brasileira de direitos autorais foi revogada recentemente diante de portos de software internacional livres.',
      'Porque em litígios ou disputas de plágio e disputas contratuais, é o registro formal que confere legitimidade indubitável e substância de prova inequívoca perante a justiça.',
      'Porque se você não pagar o registro, sua criação expira no Figma em exatamente 6 meses do salvamento original.',
      'Porque apenas softwares hospedados em servidores nacionais precisam de amparo legal, dispensando-o para apps web internacionais.'
    ],
    correctAnswerIndex: 1,
    explanation: 'Correto! Conforme a Aula 08, embora a atribuição seja instantânea, o registro formal constitui o escudo que consolida a prova legal, demonstrando substância contra plágios, disputas e apropriações indevidas.'
  },
  {
    id: 'l8',
    level: 8,
    prize: 'R$ 64.000',
    type: 'multiple',
    category: 'registro',
    title: 'Cruzando Fronteiras Digitais',
    scenario: 'Seu sistema inovador de telemedicina será publicado em servidores globais nos EUA e Europa. Por que a Aula 08 aconselha a obtenção de uma Certificação Internacional no registro de design e sistemas?',
    options: [
      'Para garantir que os usuários estrangeiros paguem impostos diretos ao seu consórcio nacional por meio de boleto físico.',
      'Porque o certificado físico internacional anula todas as licenças não-exclusivas ativas de criadores fora do seu país.',
      'Porque as fronteiras digitais desaparecem na internet. O certificado garante que a autoria esteja devidamente resguardada perante litígios e facilita a comprovação técnica em contextos transnacionais.',
      'Apenas para burlar as auditorias estatais locais e não emitir as notas fiscais de propriedade sobre os códigos.'
    ],
    correctAnswerIndex: 2,
    explanation: 'Muito bem! A internet transcende barreiras geográficas. A Aula 08 aponta que o certificado internacional protege o criador além das fronteiras e desburocratiza disputas cíveis celeres.'
  },
  {
    id: 'l9',
    level: 9,
    prize: 'R$ 125.000',
    type: 'discursive',
    category: 'licencas',
    title: 'Caso Prático: O Mistério das Licenças em UI/UX',
    scenario: 'Caso Prático: O desenvolvedor sênior Maurício criou um painel dashboard customizado para o setor de atendimento médico de um hospital. A diretoria firmou com ele um contrato com cláusula de "Licenciamento de Uso de Caráter Exclusivo" pela duração de 2 anos. Um mês depois, uma clínica odontológica concorrente ofereceu a Maurício o triplo do valor para ele instalar o exato e mesmo painel com as mesmas funções para eles. Maurício pensou: "Não há problema, o código é meu e eu apenas licenciei o uso inicialmente". Analise a legalidade desse raciocínio de Maurício com base na Aula 08. O que difere uma Licença Exclusiva de uma Não-Exclusiva nesse contexto?',
    discursiveKeywords: ['exclusiva', 'não-exclusiva', 'direitos', 'simultaneamente', 'hospital'],
    discursiveModelAnswer: 'O raciocínio de Maurício é ilegal e viola o contrato firmado. De acordo com a Aula 08, a principal diferença reside na abrangência do direito concebido: a Licença Exclusiva assegura ao hospital o direito único e privativo de uso da obra no tempo contratado, impedindo Maurício de fornecer a mesma obra a terceiros ou lucrar novamente de maneira simultânea com esse ativo. Se fosse do padrão "Licença Não-Exclusiva", Maurício estaria autorizado a vender/conceder múltiplos acessos simultâneos para diversos clientes e clínicas diferentes. Ao tentar vender para a concorrência, ele quebra o termo exclusivo, o que gera pesadas implicações e quebra ética contratual civil.',
    explanation: 'Tipos de Licença (Aula 08): Cláusulas de exclusividade impedem a revenda das mesmas artes ou layouts. Essencial no comércio de UI/UX!'
  },
  {
    id: 'l10',
    level: 10,
    prize: 'R$ 500.000',
    type: 'multiple',
    category: 'licencas',
    title: 'Bancos de Imagens e Uso Ético',
    scenario: 'Ao prototipar a interface de landing page de um SaaS de investimentos, quais as práticas ideais e seguras para garantir que as ilustrações e fotos recomendadas estejam de acordo com as diretrizes e regras éticas vigentes indicadas na Aula 08?',
    options: [
      'Buscar livremente no Google Imagens aplicando capturas de tela e ignorando marcas d\'água já que se trata de uma interface para web fictícia.',
      'Criar interfaces sem qualquer imagem, visto que nenhuma mídia na web possui liberação ou regulamentação legal pacífica.',
      'Utilizar bancos de imagens que oferecem opções gratuitas e livres de licença para base segura de design ou realizar contato direto documentado com criadores mantendo registros de permissão.',
      'Sempre copiar as imagens de competidores diretos de mercado usando scraping automático de dados sem permissões de uso.'
    ],
    correctAnswerIndex: 2,
    explanation: 'Excelente! A Aula 08 ressalta a importância de buscar sempre fontes éticas e confiáveis, sejam bancos de imagens gratuitos de licenças livres ou documentação direta ao realizar contato com os autores de mídias.'
  },
  {
    id: 'l11',
    level: 11,
    prize: 'R$ 1.000.000',
    type: 'discursive',
    category: 'registro',
    title: 'A Pergunta de Um Milhão de Reais! O Desafio Supremo de Compliance em UI/UX',
    scenario: 'Caso de Ouro: Você é o Arquiteto Legal líder de uma EdTech que está prestes a fechar uma fusão milionária de tecnologia de interface com uma multinacional. Um de seus produtos inovadores inclui um gerador de fluxogramas no Figma que utiliza fontes de ícones do mercado. Para a auditoria da transação ser um sucesso e garantir a segurança intelectual do software em mais de 45 países digitais, elabore um plano estratégico resumido de proteção. No seu texto, fundamente a importância da documentação formal, a diferença entre a proteção de elementos individuais (ilustrações e layout específico da Aula 08) e as ações para resguardar a propriedade face a parceiros externos internacionais.',
    discursiveKeywords: ['proteção', 'registro', 'certificado internacional', 'exclusivo', 'documentar', 'moral'],
    discursiveModelAnswer: 'Para uma transação desse porte, o plano deve contemplar três pilares: 1) Registro Formal e Certificado Internacional do codebase e das identidades visuais de UI/UX para blindar judicialmente a propriedade coletiva em múltiplos países, garantindo amparo transnacional. 2) Documentação de Licenças: Revisar se os ícones e softwares agregados possuem licença de uso comercial não-exclusiva clara, evitando litígios com criadores externos e mantendo os registros de permissões. 3) Individualização: Diferenciar o layout geral do sistema das ilustrações e elementos visuais de UI individuais (conforme Aula 08), aplicando acordos de cessão patrimonial escrita com os designers externos, certificando que seus Direitos Morais de autoria sejam atribuídos ao mesmo tempo em que a exploração econômica pertence unicamente à EdTech.',
    explanation: 'PARABÉNS! Você consolidou a blindagem intelectual internacional e garantiu o prêmio de 1 MILHÃO DE REAIS pelo seu conhecimento técnico em UI/UX e Direitos Autorais!'
  }
];

export const BIBLIOTECA_CONTEUDO = [
  {
    titulo: "1. Noções Fundamentais e a Era Digital (Aula 07)",
    topicos: [
      {
        subtitulo: "Importância na Sociedade Tecnológica",
        descricao: "No cenário virtual, onde a replicação de arquivos, designs de interfaces do Figma e códigos-fonte do VS Code é instantânea, a lei age para garantir a autenticidade e o incentivo contínuo da inovação criativa. Respeitar as diretrizes autorais gera um mercado saudável, com investimentos sólidos na prestação de serviços criativos."
      },
      {
        subtitulo: "Direito de Autoria na Rede",
        descricao: "Diz respeito ao amparo que garante a atribuição correta e impede o desvio intelectual de projetos desenvolvidos por agências ou desenvolvedores independentes."
      }
    ]
  },
  {
    titulo: "2. O Divisor das Águas: Direitos Morais e Patrimoniais (Aula 07)",
    topicos: [
      {
        subtitulo: "O Direito Moral (O Vínculo Pessoal)",
        descricao: "É direto, inalienável, imprescritível e de natureza perpétua. Ele protege a alma da criação artística e o nexo entre o designer e seu projeto. Mesmo que o criador venda todo o seu projeto de desenvolvimento de software por milhões de reais para terceiros, ele continua titular dos direitos morais: o direito de requerer o reconhecimento como dono ou idealizador, impedir distorções drásticas que afetem sua reputação (direito à integridade) e decidir sobre a estreia pública (divulgação)."
      },
      {
        subtitulo: "O Direito Patrimonial (A Exploração Econômica)",
        descricao: "É o aspeto econômico e negociável da propriedade. Refere-se à exploração monetária: autorizar ou vetar a publicação paga, locação, distribuição em lojas corporativas, alteração para faturamento, etc. Pode ser livremente doado, alienado, compartilhado ou cedido, dando amparo às transações de tecnologia e aos contratos cotidianos de agências."
      }
    ]
  },
  {
    titulo: "3. Registro, Fronteiras Virtuais e Segurança Jurídica (Aula 08)",
    topicos: [
      {
        subtitulo: "Proteção Automática vs. Registro Formal",
        descricao: "Pelo Direito Autoral na Convenção de Berna e legislações correspondentes, a criação garante proteção automática ao criador no momento que ela é posta em ambiente tangível (Figma ou editor de texto). No entanto, em caso de plágios escancarados, engenharia reversa predatória ou descumprimento contratual, é o registro formal escrito consolidado que dá legitimidade de prova jurídica."
      },
      {
        subtitulo: "O Certificado Internacional",
        descricao: "Sua obtenção serve como escudo global, permitindo a comprovação célere de autoria em disputas em App Stores ou provedores de nuvem globais, uma vez que a internet transpassa qualquer divisa de países físicos."
      }
    ]
  },
  {
    titulo: "4. Licenciamento de Ativos e Busca Ética (Aula 08)",
    topicos: [
      {
        subtitulo: "Licenciamento Exclusivo",
        descricao: "Quando o licenciante concede uso único de layouts ou códigos para um de seus clientes por período de tempo específico. O autor original não pode negociar paralelamente as mesmas criações para outros competidores comerciais concorrentes naquele mesmo período."
      },
      {
        subtitulo: "Licenciamento Não-Exclusivo",
        descricao: "Modalidade em que o criador pode vender os direitos de uso do seu plugin ou kit UI para múltiplos desenvolvedores simultaneamente, auferindo renda recorrente sobre o mesmo ativo sem quaisquer impedimentos judiciais cíveis."
      },
      {
        subtitulo: "Bancos de Ativos e Imagens Gratuitas",
        descricao: "Para fins de mockup e protótipos em conformidade com as regras éticas, os profissionais devem evitar puxar mídias livres não-autorizadas em buscadores de imagens comuns. Devem recorrer a bibliotecas de imagens de propriedade compartilhada ou fontes que fornecem fotos gratuitas de licenças livres documentadas, respeitando o contato direto quando aplicável."
      }
    ]
  }
];
