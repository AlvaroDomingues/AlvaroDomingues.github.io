/**
 * Todo o texto do portfólio fica aqui. Para atualizar o site, edite este arquivo.
 */

export const person = {
  name: "Álvaro Domingues",
  github: "https://github.com/AlvaroDomingues",
  linkedin: "https://www.linkedin.com/in/alvaro-domingues/",
  // Preencha para o botão aparecer no site. Vazio = não aparece.
  email: "alvarodomingues98@gmail.com",
  whatsapp: "5555997153824", // só números, com DDI e DDD: 5555999999999
  resume: "./curriculo-alvaro-domingues.pdf", // coloque o PDF em /public e escreva "./curriculo.pdf"
};

export const intro = {
  role: "Desenvolvedor full stack",
  text: "Construo e mantenho sistemas web, da interface ao banco de dados.",
};

export interface Project {
  id: string;
  name: string;
  /** Frase do topo do site: o que o projeto resolve. */
  headline: string;
  summary: string;
  image: { src: string; alt: string; width: number; height: number };
  points: { title: string; text: string }[];
  stack: string[];
  context: string;
  repo: string;
}

export const projects: Project[] = [
  {
    id: "transcreve",
    name: "Transcreve",
    headline: "Áudio e vídeo transformados em texto",
    summary:
      "Aplicação web que transforma áudio e vídeo em texto com o tempo de cada fala. Não pede cadastro e exporta em TXT, SRT, VTT e JSON.",
    image: {
      src: "./img/transcreve.webp",
      alt: "Tela inicial do Transcreve com um áudio carregado, a onda sonora e o botão Iniciar transcrição",
      width: 1600,
      height: 900,
    },
    points: [
      {
        title: "Arquivos longos sem travar a página",
        text: "O envio entra em uma fila e outro processo faz a transcrição, enquanto a tela mostra o progresso real.",
      },
      {
        title: "Privacidade desde o projeto",
        text: "O áudio é apagado depois do processamento, o texto expira e o resultado só abre com a chave de quem enviou o arquivo.",
      },
      {
        title: "Transcrição que pode trocar de motor",
        text: "O Whisper roda no próprio servidor. Também é possível usar um serviço externo, com volta automática ao local em caso de falha.",
      },
    ],
    stack: ["React", "TypeScript", "Python", "FastAPI", "Celery", "Redis", "PostgreSQL", "Docker"],
    context: "Projeto individual, 2026",
    repo: "https://github.com/AlvaroDomingues/Transcrevendo_audio",
  },
  {
    id: "lumiere",
    name: "Lumière",
    headline: "Agenda de barbearias sem conflito de horário",
    summary:
      "Sistema de gestão para barbearias: agenda, clientes, equipe, financeiro e uma página para o cliente marcar o próprio horário.",
    image: {
      src: "./img/lumiere.webp",
      alt: "Agenda do dia na Lumière, com horários concluídos, confirmados e pendentes",
      width: 1600,
      height: 1000,
    },
    points: [
      {
        title: "Dois clientes nunca ficam com o mesmo horário",
        text: "A regra é checada na aplicação e garantida pelo PostgreSQL, mesmo que os dois confirmem no mesmo instante.",
      },
      {
        title: "Várias barbearias no mesmo sistema",
        text: "Cada consulta é limitada à barbearia de quem está logado, com permissões diferentes por função.",
      },
    ],
    stack: ["React", "TypeScript", "Node.js", "NestJS", "Prisma", "PostgreSQL", "Docker"],
    context: "Projeto individual, 2026",
    repo: "https://github.com/AlvaroDomingues/Barbearia",
  },
  {
    id: "mini-discord",
    name: "Mini-Discord",
    headline: "Crie canais e converse por texto",
    summary:
      "Crie canais e converse por texto, no estilo do Discord. As mensagens chegam mesmo depois de uma queda de conexão.",
    image: {
      src: "./img/mini-discord.webp",
      alt: "Conversa no canal geral do Mini-Discord entre Alice e Bob",
      width: 1600,
      height: 1000,
    },
    points: [
      {
        title: "Entrega garantida, sem mensagem repetida",
        text: "O protocolo MQTT reenvia o que não foi confirmado, e o sistema descarta as cópias.",
      },
      {
        title: "Testado com um servidor de mensagens real",
        text: "Além dos testes isolados, há um teste de integração com o Mosquitto.",
      },
    ],
    stack: ["Python", "Flask", "MQTT", "SQLite", "JavaScript", "Docker"],
    context: "Disciplina de Redes, 2026",
    repo: "https://github.com/AlvaroDomingues/Discord-resdes",
  },
];

export const otherProjects = [
  {
    year: "2026",
    id: "central-reator",
    name: "Central de Supervisão do Reator",
    text: "Sistema acadêmico em equipe que acompanha sensores e alarmes de um reator. Construí o login, com permissões por papel e registro de acessos.",
    stack: ["Java", "Spring", "React"],
    url: "https://github.com/rlampago22/RP-IV",
  },
  {
    year: "2026",
    id: "briefing-bot",
    name: "Discord Briefing Bot",
    text: "Bot que pergunta seus assuntos de interesse e envia um resumo diário de notícias por Discord e e-mail. Feito em dupla.",
    stack: ["Python", "OpenAI", "NewsAPI"],
    url: "https://github.com/AlvaroDomingues/Bot-noticias",
  },
  {
    year: "2026",
    id: "mcp-estoque",
    name: "MCP Estoque",
    text: "Demonstração de como um assistente de IA consulta o estoque de uma loja usando o Model Context Protocol.",
    stack: ["Python", "MCP"],
    url: "https://github.com/AlvaroDomingues/MCP_Application",
  },
  {
    year: "2025",
    id: "seac",
    name: "SEAC Gestão",
    text: "Fluxo de caixa para propriedades rurais, com receitas, despesas, áreas produtivas, fornecedores e relatórios.",
    stack: ["React", "TypeScript", "Supabase"],
    url: "https://github.com/AlvaroDomingues/Cash_flow_agricultural",
  },
  {
    year: "2023",
    id: "subestacoes",
    name: "Manutenção de subestações",
    text: "Registro de manutenções em equipamentos de média tensão, com relatórios para auditoria. Feito em equipe de seis pessoas.",
    stack: ["HTML", "CSS", "JavaScript"],
    url: "https://github.com/AlvaroDomingues/mnt_subestacoes",
  },
];

export const jobs = [
  {
    role: "Desenvolvedor full stack",
    id: "venda-erp",
    company: "Venda ERP",
    headline: "Notas fiscais e pagamentos em um ERP em nuvem",
    stack: ["C#", ".NET", "Angular", "MongoDB", "AWS"],
    period: "Março de 2026 até hoje",
    text: "ERP em nuvem para pequenas e médias empresas, com vendas, estoque, financeiro, fiscal e logística.",
    points: [
      "Emissão de notas fiscais eletrônicas (NF-e, NFC-e, NFS-e e MDF-e) conforme as regras brasileiras.",
      "Melhorias no ponto de venda, integrado ao fiscal e ao estoque.",
      "Integração com Mercado Pago, boletos, assinatura digital e Serasa.",
      "Rotinas automáticas e sincronização de dados entre serviços.",
    ],
  },
  {
    role: "Desenvolvedor full stack",
    id: "2day",
    company: "2Day IT Solutions",
    headline: "Sistema web usado por mais de 7.000 pessoas",
    stack: ["PHP", "Laravel", "Vue.js", "Python", "MySQL", "PostgreSQL"],
    period: "Novembro de 2024 a março de 2026",
    text: "Software sob demanda, incluindo um sistema usado por mais de 7.000 pessoas.",
    points: [
      "Recursos colaborativos em tempo real.",
      "Integração com vários sistemas externos.",
      "Modelagem de bancos e migração de dados de sistemas antigos.",
      "Automações que reduziram em 40% o tempo de processamento de dados.",
    ],
  },
];

export const about = [
  "Moro no Rio Grande do Sul e curso Engenharia de Software na Unipampa. Comecei em 2022 com HTML e CSS e publiquei cada etapa no GitHub.",
  "Hoje trabalho com sistemas que empresas usam todos os dias e, nos meus projetos, cuido de tudo: interface, API, banco e infraestrutura.",
  "Uso ferramentas de IA no dia a dia para programar, depurar e analisar regras de negócio.",
];

export const facts = [
  {
    area: "Formação",
    items:
      "Engenharia de Software na Unipampa, conclusão prevista para 2027. Imersão em Computação Avançada da Residência em TIC, BRISA",
  },
  { area: "Idiomas", items: "Português nativo, inglês avançado, espanhol intermediário" },
  {
    area: "Ferramentas",
    items:
      "C# e .NET, Python, Node.js, PHP e Laravel, Java, TypeScript, Angular, React, Vue.js, PostgreSQL, MySQL, MongoDB, Docker e AWS",
  },
];
