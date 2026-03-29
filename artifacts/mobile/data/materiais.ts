export interface Material {
  id: string;
  titulo: string;
  categoria: string;
  campoBncc: string;
  codigoBncc: string;
  descricaoBncc: string;
  emoji: string;
  corFundo: string;
  faixaEtaria: string;
  passos: string[];
  materiaisNecessarios: string[];
  tempoEstimado: string;
  pdfUrl: string;
  salvo: boolean;
}

export const CAMPOS_EXPERIENCIA = [
  { label: "Eu e o Outro", short: "EO", icon: "users" },
  { label: "Escuta e Fala", short: "EF", icon: "message-circle" },
  { label: "Traços e Sons", short: "TS", icon: "edit-3" },
  { label: "Espaço, Tempo", short: "ETS", icon: "globe" },
  { label: "Quantidade e Formas", short: "QF", icon: "hash" },
];

export const CATEGORIAS = [
  { label: "Todos", emoji: "🎯" },
  { label: "Planejamentos", emoji: "📅" },
  { label: "Letramento", emoji: "✏️" },
  { label: "Sazonais", emoji: "🌈" },
  { label: "Dinâmicas", emoji: "🎮" },
  { label: "Arte", emoji: "🎨" },
  { label: "Matemática", emoji: "🔢" },
];

export const materiais: Material[] = [
  {
    id: "1",
    titulo: "Planejamento Semanal — Família",
    categoria: "Planejamentos",
    campoBncc: "EO",
    codigoBncc: "EI03EO01",
    descricaoBncc:
      "Demonstrar empatia pelos outros, percebendo que as pessoas têm diferentes sentimentos, necessidades e maneiras de pensar e agir.",
    emoji: "👨‍👩‍👧",
    corFundo: "#6C63FF",
    faixaEtaria: "4-5 anos",
    passos: [
      "Roda de conversa: pergunte às crianças sobre suas famílias",
      'Leitura do livro "Minha Família é Colorida"',
      "Atividade: desenhar os membros da família",
      "Socialização: cada criança apresenta seu desenho",
    ],
    materiaisNecessarios: ["Papel sulfite", "Giz de cera", "Lápis colorido"],
    tempoEstimado: "45 min",
    pdfUrl: "#",
    salvo: false,
  },
  {
    id: "2",
    titulo: "Vogais — Sequência Lúdica",
    categoria: "Letramento",
    campoBncc: "EF",
    codigoBncc: "EI03EF01",
    descricaoBncc:
      "Expressar ideias, desejos e sentimentos sobre suas vivências por meio da linguagem oral e escrita.",
    emoji: "✏️",
    corFundo: "#4ECDC4",
    faixaEtaria: "4-5 anos",
    passos: [
      "Apresentar cada vogal com cartaz colorido",
      "Cantar a música das vogais",
      "Jogo da memória com vogais",
      "Atividade: colar figuras que começam com cada vogal",
    ],
    materiaisNecessarios: [
      "Cartazes A3",
      "Revistas para recorte",
      "Cola",
      "Tesoura sem ponta",
    ],
    tempoEstimado: "50 min",
    pdfUrl: "#",
    salvo: true,
  },
  {
    id: "3",
    titulo: "Páscoa Planejada — Semana Completa",
    categoria: "Sazonais",
    campoBncc: "CG",
    codigoBncc: "EI03CG02",
    descricaoBncc:
      "Demonstrar controle e adequação do uso de seu corpo em brincadeiras e atividades cotidianas.",
    emoji: "🐣",
    corFundo: "#FF6B6B",
    faixaEtaria: "4-5 anos",
    passos: [
      "Contação de história: A origem da Páscoa",
      "Pintura de ovos com tinta guache",
      "Caça ao ovo na sala/pátio",
      "Confecção de coelho com papel",
    ],
    materiaisNecessarios: [
      "Ovos plásticos",
      "Tinta guache",
      "Pincel",
      "Papel crepom",
    ],
    tempoEstimado: "1h 20min",
    pdfUrl: "#",
    salvo: false,
  },
  {
    id: "4",
    titulo: "150 Dinâmicas de Integração",
    categoria: "Dinâmicas",
    campoBncc: "ETS",
    codigoBncc: "EI03ETS02",
    descricaoBncc:
      "Observar e explorar ambientes com curiosidade, fazendo perguntas, levantando hipóteses e buscando respostas.",
    emoji: "🎮",
    corFundo: "#FFE66D",
    faixaEtaria: "4-5 anos",
    passos: [
      "Escolher a dinâmica conforme o objetivo do dia",
      "Preparar o espaço com antecedência",
      "Explicar as regras de forma lúdica",
      "Realizar a atividade e fazer roda de conversa ao final",
    ],
    materiaisNecessarios: ["Varia por dinâmica", "Ver PDF para detalhes"],
    tempoEstimado: "20-40 min",
    pdfUrl: "#",
    salvo: false,
  },
  {
    id: "5",
    titulo: "Coordenação Motora Fina — Semana 1",
    categoria: "Arte",
    campoBncc: "TS",
    codigoBncc: "EI03TS01",
    descricaoBncc:
      "Utilizar sons produzidos por materiais, objetos e instrumentos musicais durante brincadeiras de faz de conta.",
    emoji: "✂️",
    corFundo: "#FD79A8",
    faixaEtaria: "4-5 anos",
    passos: [
      "Exercícios de aquecimento das mãos",
      "Atividade de pontilhismo com cotonete",
      "Recorte de formas geométricas",
      "Colagem criativa com os recortes",
    ],
    materiaisNecessarios: ["Cotonete", "Tinta", "Tesoura sem ponta", "Cola"],
    tempoEstimado: "40 min",
    pdfUrl: "#",
    salvo: false,
  },
  {
    id: "6",
    titulo: "Números 1 a 10 — Atividade Concreta",
    categoria: "Matemática",
    campoBncc: "ETS",
    codigoBncc: "EI03ETS03",
    descricaoBncc:
      "Identificar e selecionar fontes de informações para responder a questões sobre a natureza, seus fenômenos e sua conservação.",
    emoji: "🔢",
    corFundo: "#74B9FF",
    faixaEtaria: "4-5 anos",
    passos: [
      "Apresentar os números com material concreto (tampinhas, pedrinhas)",
      "Contar e agrupar objetos",
      "Jogo: associar número à quantidade",
      "Atividade impressa de ligar número à figura",
    ],
    materiaisNecessarios: ["Tampinhas coloridas", "Dados", "Atividade impressa"],
    tempoEstimado: "45 min",
    pdfUrl: "#",
    salvo: false,
  },
  {
    id: "7",
    titulo: "Calendário e Rotina — Semana",
    categoria: "Planejamentos",
    campoBncc: "ETS",
    codigoBncc: "EI03ETS01",
    descricaoBncc:
      "Estabelecer relações de frequência, ordem e sequência com base em observações do cotidiano.",
    emoji: "📅",
    corFundo: "#6C63FF",
    faixaEtaria: "4-5 anos",
    passos: [
      "Montar o calendário coletivamente",
      "Identificar dia, mês e ano",
      "Registrar a rotina do dia com desenhos",
      "Conversar sobre ontem, hoje e amanhã",
    ],
    materiaisNecessarios: [
      "Calendário impresso",
      "Cartolina",
      "Caneta piloto",
    ],
    tempoEstimado: "30 min",
    pdfUrl: "#",
    salvo: false,
  },
  {
    id: "8",
    titulo: "Natureza Viva — Plantas",
    categoria: "Sazonais",
    campoBncc: "ETS",
    codigoBncc: "EI03ETS04",
    descricaoBncc:
      "Registrar observações, manipulações e medidas, usando múltiplas linguagens como desenho, registro fotográfico e gráficos.",
    emoji: "🌱",
    corFundo: "#4ECDC4",
    faixaEtaria: "4-5 anos",
    passos: [
      "Observar plantas no pátio da escola",
      "Registrar com desenhos as partes da planta",
      "Plantar uma semente em copinho",
      "Acompanhar o crescimento ao longo da semana",
    ],
    materiaisNecessarios: [
      "Sementes",
      "Terra",
      "Copinhos descartáveis",
      "Régua",
    ],
    tempoEstimado: "55 min",
    pdfUrl: "#",
    salvo: false,
  },
  {
    id: "9",
    titulo: "Brincadeiras Folclóricas",
    categoria: "Dinâmicas",
    campoBncc: "EO",
    codigoBncc: "EI03EO05",
    descricaoBncc:
      "Demonstrar valorização das características de seu próprio corpo e reconhecer as de outras pessoas.",
    emoji: "🎪",
    corFundo: "#FFE66D",
    faixaEtaria: "4-5 anos",
    passos: [
      "Apresentar a história da brincadeira folclórica",
      "Aprender a música ou cantiga",
      "Praticar a brincadeira em grupo",
      "Registrar com desenho a brincadeira favorita",
    ],
    materiaisNecessarios: ["Giz para quadra", "Bola", "Corda"],
    tempoEstimado: "60 min",
    pdfUrl: "#",
    salvo: false,
  },
  {
    id: "10",
    titulo: "Texturas e Cores — Arte Sensorial",
    categoria: "Arte",
    campoBncc: "TS",
    codigoBncc: "EI03TS02",
    descricaoBncc:
      "Expressar-se livremente por meio de desenho, pintura, colagem, dobradura e escultura.",
    emoji: "🎨",
    corFundo: "#FD79A8",
    faixaEtaria: "4-5 anos",
    passos: [
      "Explorar materiais de diferentes texturas",
      "Pintura com os dedos em papel grande",
      "Colagem com materiais naturais",
      "Exposição das obras no corredor",
    ],
    materiaisNecessarios: [
      "Tinta guache",
      "Papel kraft",
      "Folhas, sementes",
      "Cola",
    ],
    tempoEstimado: "50 min",
    pdfUrl: "#",
    salvo: false,
  },
];
