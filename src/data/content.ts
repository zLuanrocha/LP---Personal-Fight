export interface ModalityItem {
  id: string;
  index: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  width: number;
  height: number;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface LessonStep {
  id: string;
  label: string;
  title: string;
  description: string;
}

export interface AudiencePoint {
  id: string;
  index: string;
  title: string;
  description: string;
}

/**
 * Espaços preparados para substituição posterior por fotografias reais de Luan Rocha.
 */
export const HERO_MEDIA = {
  image: '/assets/aistudio/DSC00904.webp',
  alt: 'Luan Rocha, instrutor de Muay Thai, segurando aparadores de treino',
  width: 900,
  height: 1347,
};

export const MODALITIES: ModalityItem[] = [
  {
    id: 'personal-individual',
    index: '01',
    title: 'Personal Individual',
    description:
      'Um acompanhamento próximo, com exercícios e técnicas adaptados ao seu nível, objetivos e evolução.',
    image: '/assets/aistudio/Personal_Individual.1_a9398532.webp',
    imageAlt:
      'Luan Rocha orientando aluna em treino individual de Muay Thai com chute nos aparadores',
    imagePosition: 'object-[50%_35%]',
    width: 650,
    height: 650,
  },
  {
    id: 'treinamento-domicilio',
    index: '02',
    title: 'Treinamento a Domicílio',
    description:
      'Você não precisa adaptar toda a sua rotina para treinar. Levamos o treinamento até você, com praticidade e acompanhamento individual.',
    image: '/assets/aistudio/Treinamento_a_Domicilio_f887cd5b.webp',
    imageAlt:
      'Aula particular de Muay Thai a domicílio com Luan Rocha segurando aparadores para aluna',
    imagePosition: 'object-[50%_26%]',
    width: 477,
    height: 539,
  },
  {
    id: 'treinamento-ct',
    index: '03',
    title: 'Treinamento no CT',
    description:
      'Um ambiente preparado para você desenvolver sua técnica, ganhar confiança e aproveitar cada sessão.',
    image: '/assets/aistudio/Treinamento_no_CT_370ecf3d.webp',
    imageAlt:
      'Treinamento personalizado de Muay Thai no centro de treinamento com manoplas e aparadores',
    imagePosition: 'object-[50%_25%]',
    width: 650,
    height: 431,
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'nunca-pratiquei',
    question: 'Nunca pratiquei Muay Thai. Posso começar?',
    answer:
      'Sim. O acompanhamento individual permite ensinar cada movimento do zero, com atenção técnica e no ritmo ideal para você ganhar confiança desde a primeira aula.',
  },
  {
    id: 'condicionamento',
    question: 'Preciso ter condicionamento físico?',
    answer:
      'Não. O treino é adaptado ao seu momento atual e evolui junto com você — o condicionamento é construído gradualmente ao longo das sessões.',
  },
  {
    id: 'treino-individual',
    question: 'O treino é individual?',
    answer:
      'Sim. Todo o planejamento, o ritmo da aula e a correção técnica são voltados exclusivamente para você, sem turmas lotadas.',
  },
  {
    id: 'atendimento-domicilio',
    question: 'Como funciona o atendimento a domicílio?',
    answer:
      'Os treinamentos são realizados no local combinado, levando os equipamentos necessários mediante alinhamento prévio de espaço e disponibilidade de horário.',
  },
  {
    id: 'condominio',
    question: 'Posso treinar no meu condomínio?',
    answer:
      'Sim. Se o seu condomínio possuir academia, espaço funcional ou área reservada adequada, o atendimento pode ser feito diretamente lá.',
  },
  {
    id: 'valores-pacotes',
    question: 'Como funcionam os valores e pacotes?',
    answer:
      'Os formatos e valores variam de acordo com a modalidade, o local de atendimento e a frequência semanal. Basta chamar pelo WhatsApp para conhecer as opções disponíveis.',
  },
];

export const LESSON_STEPS: LessonStep[] = [
  {
    id: 'aquecimento-mobilidade',
    label: 'Etapa 1',
    title: 'Aquecimento e mobilidade',
    description:
      'Preparação de quadris, ombros e tornozelos para soltar o corpo e evitar lesões.',
  },
  {
    id: 'tecnica-manopla-pads',
    label: 'Etapa 2',
    title: 'Técnica, manopla e thai pads',
    description:
      'Ajuste de base, guarda e sequências dinâmicas de socos, cotovelos, chutes e joelhadas com foco em potência e respiração em tempo real.',
  },
  {
    id: 'condicionamento-final',
    label: 'Etapa 3',
    title: 'Condicionamento final',
    description:
      'Blocos intensos de core e fôlego seguidos de alongamento guiado para recuperar.',
  },
];

export const AUDIENCE_POINTS: AudiencePoint[] = [
  {
    id: 'para-quem-esta-comecando',
    index: '01',
    title: 'Para quem está começando',
    description:
      'Nunca praticou Muay Thai? Você pode começar do zero, aprendendo os movimentos e construindo confiança gradualmente.',
  },
  {
    id: 'nova-rotina',
    index: '02',
    title: 'Para quem busca uma nova rotina',
    description:
      'Uma alternativa dinâmica para sair da monotonia dos exercícios tradicionais e encontrar uma atividade que desperte seu interesse.',
  },
  {
    id: 'atencao-individual',
    index: '03',
    title: 'Para quem valoriza atenção individual',
    description:
      'Um acompanhamento próximo, com atenção à sua técnica, suas dificuldades e seus objetivos.',
  },
];

export interface AudiencePhoto {
  id: string;
  image: string;
  alt: string;
  imagePosition?: string;
  width: number;
  height: number;
}

export const AUDIENCE_CAROUSEL: AudiencePhoto[] = [
  {
    id: 'instrutor-chute-saco',
    image: '/assets/aistudio/photo_4983443789435309477_y_a71989da.webp',
    alt: 'Luan Rocha executando chute alto no saco de pancadas durante treino de Muay Thai',
    imagePosition: 'object-[50%_40%]',
    width: 650,
    height: 870,
  },
  {
    id: 'treino-aparadores-ct',
    image: '/assets/aistudio/Screenshot_1_435344df.webp',
    alt: 'Treinamento de chutes nos aparadores com acompanhamento técnico no centro de treinamento',
    imagePosition: 'object-[50%_35%]',
    width: 601,
    height: 810,
  },
  {
    id: 'treino-domicilio-externo',
    image: '/assets/aistudio/Screenshot_6_456c573d.webp',
    alt: 'Luan Rocha conduzindo treinamento individual de Muay Thai em área externa residencial',
    imagePosition: 'object-[50%_30%]',
    width: 599,
    height: 636,
  },
  {
    id: 'treino-manoplas-ct',
    image: '/assets/aistudio/Treinamento_no_CT_370ecf3d.webp',
    alt: 'Sessão prática de Muay Thai com foco em técnica e movimentação no CT',
    imagePosition: 'object-[42%_25%]',
    width: 650,
    height: 431,
  },
  {
    id: 'chute-saco-tatame',
    image: '/assets/aistudio/Screenshot_13_a4b4ccd6.webp',
    alt: 'Chute lateral no saco de pancadas em treino técnico de Muay Thai',
    imagePosition: 'object-[50%_35%]',
    width: 650,
    height: 1004,
  },
  {
    id: 'chute-alto-personal',
    image: '/assets/aistudio/Personal_Individual.1_a9398532.webp',
    alt: 'Aluna executando chute alto nos aparadores segurados por Luan Rocha',
    imagePosition: 'object-[50%_35%]',
    width: 650,
    height: 650,
  },
  {
    id: 'manopla-ar-livre-entardecer',
    image: '/assets/aistudio/Screenshot_8_28a1e17b.webp',
    alt: 'Luan Rocha segurando manoplas em treino ao ar livre ao entardecer com aluna',
    imagePosition: 'object-[50%_38%]',
    width: 551,
    height: 848,
  },
];


