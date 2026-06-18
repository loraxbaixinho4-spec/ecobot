import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  MessageSquare, 
  CheckSquare, 
  HelpCircle, 
  BookOpen, 
  Cloud, 
  Zap, 
  Droplet, 
  Award, 
  ChevronRight, 
  Info,
  Calendar,
  Sparkles,
  User,
  X
} from 'lucide-react';
import { Message, Task, Badge, QuizQuestion, EcoInnovation, UserProfile } from './types';
import { EcoChat } from './components/EcoChat';
import { EcoTasks } from './components/EcoTasks';
import { EcoQuiz } from './components/EcoQuiz';
import { EcoInnovations } from './components/EcoInnovations';
import { Leaderboard } from './components/Leaderboard';

// INITIAL DATA CONSTANTS FOR ECOBOT IN PORTUGUESE
const INITIAL_TASKS: Task[] = [
  {
    id: 'task-1',
    title: 'Desligar standby das tomadas',
    description: 'Deixar TVs, modems e eletrônicos fora da tomada à noite ou ao sair de casa.',
    category: 'energy',
    impactValue: 240,
    unit: 'Wh de energia',
    xpReward: 15,
    completedToday: false,
    historyCount: 0
  },
  {
    id: 'task-2',
    title: 'Utilizar eco-bag sustentável',
    description: 'Evitar sacolas plásticas fósseis descartáveis de uso rápido ao fazer compras no mercado.',
    category: 'waste',
    impactValue: 120,
    unit: 'g de plástico evitado',
    xpReward: 10,
    completedToday: false,
    historyCount: 0
  },
  {
    id: 'task-3',
    title: 'Reduzir banho diário',
    description: 'Limitar o seu banho a no máximo 5 minutos, economizando água filtrada e energia do chuveiro.',
    category: 'water',
    impactValue: 45,
    unit: 'Litros de água pura',
    xpReward: 25,
    completedToday: false,
    historyCount: 0
  },
  {
    id: 'task-4',
    title: 'Banimento de lixo eletrônico seco',
    description: 'Deletar 100 e-mails promocionais antigos da lixeira para reduzir armazenamento em servidores de nuvem.',
    category: 'co2',
    impactValue: 30,
    unit: 'g de CO2',
    xpReward: 20,
    completedToday: false,
    historyCount: 0
  },
  {
    id: 'task-5',
    title: 'Andar de Bicicleta/Caminhar',
    description: 'Substituir pequenos trajetos de transporte motorizado por caminhada ativa ou uso de bicicleta.',
    category: 'co2',
    impactValue: 850,
    unit: 'g de emissões evitadas',
    xpReward: 35,
    completedToday: false,
    historyCount: 0
  },
  {
    id: 'task-6',
    title: 'Destinar recicláveis limpos',
    description: 'Efetuar a lavagem rápida e separação do lixo seco do lixo úmido orgânico da sua residência.',
    category: 'waste',
    impactValue: 250,
    unit: 'g de rejeitos no lixão',
    xpReward: 15,
    completedToday: false,
    historyCount: 0
  }
];

const INITIAL_BADGES: Badge[] = [
  {
    id: 'badge-1',
    name: 'Iniciante Consciente',
    description: 'Você iniciou os seus estudos respondendo corretamente ao quiz ecológico básico!',
    icon: '🌱',
    color: 'bg-clay text-forest border border-moss',
    requirement: 'Acerte a pergunta de bioplásticos',
    unlocked: false
  },
  {
    id: 'badge-2',
    name: 'Pioneiro da Água',
    description: 'Domina os conceitos de consumo racional e redução do desperdício do recurso hídrico.',
    icon: '💧',
    color: 'bg-blue-50 text-blue-800 border border-blue-200',
    requirement: 'Acerte a pergunta de vazão de água',
    unlocked: false
  },
  {
    id: 'badge-3',
    name: 'Protetor do Carbono',
    description: 'Conhecimento aprofundado em captura direta e mineralização de CO2 na atmosfera.',
    icon: '☁️',
    color: 'bg-slate-50 text-slate-800 border border-slate-200',
    requirement: 'Acerte a pergunta de concreto negativo',
    unlocked: false
  },
  {
    id: 'badge-4',
    name: 'Gênio da Areia',
    description: 'Sabe como estocar eletricidade renovável usando calor em silos de baterias térmicas.',
    icon: '🔋',
    color: 'bg-amber-50 text-amber-800 border border-amber-200',
    requirement: 'Acerte a pergunta de Bateria de Areia',
    unlocked: false
  },
  {
    id: 'badge-5',
    name: 'Guardião Verde Integral',
    description: 'Concluiu mais de 4 ações sustentáveis no mesmo dia, provando liderança prática na comunidade.',
    icon: '🏆',
    color: 'bg-forest text-clay border border-forest/30 font-bold',
    requirement: 'Complete 4 tarefas diárias',
    unlocked: false
  }
];

const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q-1',
    question: 'Qual inovação recente finlandesa consegue estocar eletricidade excedente de fontes solar e eólica na forma de calor térmico duradouro por meses de forma extremamente barata?',
    options: [
      'Células solares de perovskita flexíveis',
      'Baterias de Areia (Sand Batteries)',
      'Turbinas hidráulicas suspensas de grafeno',
      'Células de hidrogênio geradas por algas marinhas'
    ],
    correctAnswer: 1,
    explanation: 'As Baterias de Areia (Sand Batteries) estocam calor em areias de baixo custo aquecidas a até 600°C através de eletricidade excedente renovável. Este calor é posteriormente canalizado de forma limpa para calefação urbana!',
    xpReward: 30,
    badgeToUnlock: 'badge-4'
  },
  {
    id: 'q-2',
    question: 'Qual o principal benefício e diferencial do bioplástico de algas marinhas frente aos tradicionais bioplásticos derivados de amido de milho?',
    options: [
      'Ele requer solos de alta fertilidade terrestre para plantio',
      'Ele demora mais de 100 anos para sofrer qualquer fotólise',
      'Decompõe-se em apenas 20 dias no mar se descartado incorretamente, sem deixar toxinas ou microplásticos',
      'É produzido por derretimento químico direto de restos petroquímicos'
    ],
    correctAnswer: 2,
    explanation: 'O biodegradável de algas marinhas é altamente solúvel se descartado no mar ou água quente, se transformando em alimento biológico inofensivo para animais aquáticos, ao contrário de polímeros sintéticos que geram poluição persistente.',
    xpReward: 30,
    badgeToUnlock: 'badge-1'
  },
  {
    id: 'q-3',
    question: 'Como funciona a revolucionária tecnologia de concreto de Carbono Negativo (Tijolos de CO2) usada na infraestrutura civil modernizada?',
    options: [
      'Emite mais gases para acelerar a queima interna de blocos',
      'Injeta CO2 capturado da atmosfera na liga do concreto, mineralizando-o em calcária sólida permanente e aumentando a rigidez estrutural',
      'Trata-se de uma liga composta inteiramente por isopor reciclado compactado e cola comum de papelaria',
      'Substitui o cimento por argila comum de rios selvagens sem processamento'
    ],
    correctAnswer: 1,
    explanation: 'A tecnologia mineraliza dióxido de carbono nos insumos do bloco, transformando o gás poluidor em um cristal pétreo definitivo. O CO2 é encapsulado para sempre e o cimento fica mais resistente!',
    xpReward: 30,
    badgeToUnlock: 'badge-3'
  },
  {
    id: 'q-4',
    question: 'Qual destas ações cotidianas proporciona a maior economia direta de água tratada filtrada em residências urbanas com menor esforço?',
    options: [
      'Deixar filtros domésticos pingando continuamente',
      'Evitar a limpeza periódica de calçadas de concreto',
      'Reduzir o banho diário de 15 para 5 minutos e fechar a torneira do lavatório enquanto realiza a escovação dental',
      'Realizar a lavagem do carro com mangueiras de jardim sem registro regulador'
    ],
    correctAnswer: 2,
    explanation: 'Um banho de 15 minutos gasta mais de 135 litros de água tratada. Reduzindo para 5 minutos, você economiza cerca de 90 litros diários por pessoa! Fechar a torneira na escovação economiza 12 litros por minuto adicionais.',
    xpReward: 30,
    badgeToUnlock: 'badge-2'
  }
];

const INITIAL_INNOVATIONS: EcoInnovation[] = [
  {
    id: 'in-1',
    title: 'Baterias de Areia Finlandesas',
    subtitle: 'Acumulação térmica duradoura de eletricidade excedente',
    description: 'Desenvolvido pela Polar Night Energy na Finlândia, o silo armazena calor em areia comum de construção aquecida a cerca de 600°C usando excedentes de centrais solares e eólicas locais.',
    efficacy: 'Alta Eficiência Térmica (~95%)',
    category: 'Energia Renovável',
    details: [
      'Utiliza areia comum inservível para construção civil comercial.',
      'Suporta meses de conservação térmica em silos altamente vedados.',
      'Economiza queima de gás fóssil para aquecer lares nórdicos inteiros.'
    ],
    discussPrompt: 'EcoBot, me explique como as baterias de areia conseguem manter o calor estável a mais de 500ºC sem derreter ou explodir o silo de contenção.',
    iconName: 'Zap'
  },
  {
    id: 'in-2',
    title: 'Biocapas Flexíveis de Algas',
    subtitle: 'Embalagens comestíveis de degradação acelerada',
    description: 'Polímeros biológicos extraídos de macroalgas que substituem o filme plástico elástico em sachês, canudos de papelão e vasilhames alimentícios rápidos descartáveis.',
    efficacy: 'Decomposição em 20 dias no oceano',
    category: 'Materiais Circulares',
    details: [
      'Nutre solos selvagens ao se biodegradar livremente no solo comum.',
      'Não consome terras agricultáveis ricas nem água doce subterrânea.',
      'Substitui filme plástico pvc com custo competitivo em escala.'
    ],
    discussPrompt: 'Pode me dar mais detalhes científicos de como as algas vermelhas e pardas são quimicamente esticadas para virar filme plástico de embalagem?',
    iconName: 'BookOpen'
  },
  {
    id: 'in-3',
    title: 'Concreto Capturador de Carbono',
    subtitle: 'Encapsulamento estrutural definitivo de poluentes industriais',
    description: 'Sequestra CO2 diretamente de postos poluentes que seriam lançados na atmosfera terrestre e o cristaliza permanentemente na mistura do concreto de alta pressão comercial.',
    efficacy: 'Até 150kg de CO2 aprisionados/m³',
    category: 'Construção Limpa',
    details: [
      'Melhora em até 15% a resistência à tração e compressão estrutural.',
      'Impede de forma estanque a liberação química do CO2 por séculos.',
      'Diminui a necessidade crítica de cimento tradicional de queima intensa.'
    ],
    discussPrompt: 'Pode falar sobre o concreto de carbono negativo? Ele já está sendo testado cientificamente em arranha-céus ou obras de grande porte?',
    iconName: 'Cloud'
  },
  {
    id: 'in-4',
    title: 'Células Solares de Perovskitas',
    subtitle: 'A nova era para peles de edifícios urbanos geradores de energia',
    description: 'Materiais sintéticos cristalinos flexíveis que podem ser aplicados em tintas fotovoltaicas ou janelas semi-transparentes de prédios e escritórios comerciais integrados.',
    efficacy: 'Já supera 26.1% de conversão laboratorial',
    category: 'Energia Solar',
    details: [
      'Altamente responsivo à luz difusa interior de escritórios nublados.',
      'Pode ser impresso em rolos finos contínuos de baixíssimo peso.',
      'Processo industrial consome menos calor que células de silício monocristalino.'
    ],
    discussPrompt: 'Quais as reais vantagens da Perovskita de energia solar em prédios, e quando ela chega ao público para venda comercial?',
    iconName: 'Award'
  }
];

export default function App() {
  // Navigation tabs of Natural Tones app
  const [activeTab, setActiveTab] = useState<'chat' | 'tasks' | 'quiz' | 'innovations' | 'leaderboard'>('chat');

  // LOCAL STORAGE PERSISTENCE
  const [userProfile, setUserProfile] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('ecobot_profile');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        // Fallback below
      }
    }
    return {
      level: 1,
      xp: 45,
      nextLevelXp: 350,
      totalImpact: {
        co2: 4500, // starting 4.5kg CO2 saved as reward
        water: 180, // starting 180 Liters
        energy: 1200, // starting 1.2 kWh (1200 Wh)
        waste: 400 // starting 400g
      },
      badges: [],
      completedTasksCount: 0
    };
  });

  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem('ecobot_tasks');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {}
    }
    return INITIAL_TASKS;
  });

  const [badges, setBadges] = useState<Badge[]>(() => {
    const saved = localStorage.getItem('ecobot_badges');
    if (saved) {
      try {
        const parsed = JSON.parse(saved) as Badge[];
        // Sync structures in case user changed some initial parameters but keep unlocking stats
        return INITIAL_BADGES.map(b => {
          const match = parsed.find(p => p.id === b.id);
          return match ? { ...b, unlocked: match.unlocked } : b;
        });
      } catch (e) {}
    }
    return INITIAL_BADGES;
  });

  const [messages, setMessages] = useState<Message[]>(() => {
    const saved = localStorage.getItem('ecobot_messages');
    if (saved) {
      try {
        return JSON.parse(saved).map((m: any) => ({
          ...m,
          timestamp: new Date(m.timestamp)
        }));
      } catch (e) {}
    }
    return [
      {
        id: 'msg-start',
        role: 'assistant',
        content: `Seja muito bem-vindo ao EcoBot! 🌳☕\n\nEu sou o seu copiloto de atitudes inteligentes focado em tecnologia verde e preservação de longo alcance.\n\nComo posso te ajudar no dia de hoje? Experimente explorar as abas no menu para responder quizzes de pontos, monitorar tarefas diárias sustentáveis ou ler inovações científicas de ponta!`,
        timestamp: new Date()
      }
    ];
  });

  const [answeredQuestions, setAnsweredQuestions] = useState<string[]>(() => {
    const saved = localStorage.getItem('ecobot_answered_q');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {}
    }
    return [];
  });

  const [isPending, setIsPending] = useState(false);
  const [levelUpModal, setLevelUpModal] = useState<{ show: boolean; level: number } | null>(null);

  // Sync to local storage on key updates
  useEffect(() => {
    localStorage.setItem('ecobot_profile', JSON.stringify(userProfile));
  }, [userProfile]);

  useEffect(() => {
    localStorage.setItem('ecobot_tasks', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem('ecobot_badges', JSON.stringify(badges));
  }, [badges]);

  useEffect(() => {
    localStorage.setItem('ecobot_messages', JSON.stringify(messages));
  }, [messages]);

  useEffect(() => {
    localStorage.setItem('ecobot_answered_q', JSON.stringify(answeredQuestions));
  }, [answeredQuestions]);

  // LEVEL UP CALCULATION
  const addXp = (amount: number, currentProfile: UserProfile): UserProfile => {
    let newXp = currentProfile.xp + amount;
    let newLevel = currentProfile.level;
    let nextLevelXp = currentProfile.nextLevelXp;

    while (newXp >= nextLevelXp) {
      newXp -= nextLevelXp;
      newLevel += 1;
      nextLevelXp = Math.floor(nextLevelXp * 1.25);
      
      // Trigger a beautiful micro level-up celebratory modal
      setLevelUpModal({ show: true, level: newLevel });
    }

    return {
      ...currentProfile,
      level: newLevel,
      xp: newXp,
      nextLevelXp: nextLevelXp
    };
  };

  // SEND CHAT MESSAGE
  const handleSendMessage = async (text: string) => {
    const newUserMessage: Message = {
      id: `msg-user-${Date.now()}`,
      role: 'user',
      content: text,
      timestamp: new Date()
    };

    const updatedMessages = [...messages, newUserMessage];
    setMessages(updatedMessages);
    setIsPending(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: updatedMessages.map(m => ({ role: m.role, content: m.content })),
          userProfile: userProfile
        })
      });

      if (!response.ok) {
        throw new Error('Serviço de chat temporariamente indisponível.');
      }

      const data = await response.json();
      const newBotMessage: Message = {
        id: `msg-bot-${Date.now()}`,
        role: 'assistant',
        content: data.text || 'Gostaria de saber mais sobre isso? Fale mais!',
        timestamp: new Date(),
        sources: data.sources || []
      };

      setMessages(prev => [...prev, newBotMessage]);
    } catch (error) {
      console.error("Chat API error:", error);
      // Falling back with premium conversation experience
      const fallbackMsg: Message = {
        id: `msg-bot-err-${Date.now()}`,
        role: 'assistant',
        content: `Tivemos um problema para sincronizar com o meu cérebro inteligente na nuvem temporariamente.\n\nEntretanto, como sou um EcoBot persistente, quero te apoiar! A ação "${text}" é maravilhosa! Você sabia que aplicando hábitos sustentáveis simples você consegue poupar até 450 Wh de eletricidade ociosa apenas desligando as chaves reservas do seu setup residencial?`,
        timestamp: new Date(),
        sources: []
      };
      setMessages(prev => [...prev, fallbackMsg]);
    } finally {
      setIsPending(false);
    }
  };

  // COMPLETE DAILY ECO-TASK
  const handleCompleteTask = (id: string) => {
    const matchedTask = tasks.find(t => t.id === id);
    if (!matchedTask || matchedTask.completedToday) return;

    // Set task as completed today
    setTasks(prev => prev.map(t => {
      if (t.id === id) {
        return {
          ...t,
          completedToday: true,
          historyCount: t.historyCount + 1
        };
      }
      return t;
    }));

    // Grant stats impact dynamically
    const cat = matchedTask.category;
    const value = matchedTask.impactValue;

    setUserProfile(current => {
      const copyImpact = { ...current.totalImpact };
      if (cat === 'co2') copyImpact.co2 += value;
      else if (cat === 'water') copyImpact.water += value;
      else if (cat === 'energy') copyImpact.energy += value;
      else if (cat === 'waste') copyImpact.waste += value;

      const incrementedCompleted = current.completedTasksCount + 1;
      let profileWithXp = addXp(matchedTask.xpReward, {
        ...current,
        totalImpact: copyImpact,
        completedTasksCount: incrementedCompleted
      });

      // Unlock "Guardião Verde Integral" if completed 4 or more tasks
      if (incrementedCompleted >= 4 && !profileWithXp.badges.includes('badge-5')) {
        profileWithXp.badges = [...profileWithXp.badges, 'badge-5'];
        setBadges(prev => prev.map(b => b.id === 'badge-5' ? { ...b, unlocked: true } : b));
      }

      return profileWithXp;
    });
  };

  // ANSWER CORRET ON QUIZ
  const handleAnswerCorrect = (xpReward: number, badgeIdToUnlock?: string) => {
    setUserProfile(current => {
      let updatedProfile = addXp(xpReward, current);
      
      if (badgeIdToUnlock && !updatedProfile.badges.includes(badgeIdToUnlock)) {
        updatedProfile.badges = [...updatedProfile.badges, badgeIdToUnlock];
        setBadges(prev => prev.map(b => b.id === badgeIdToUnlock ? { ...b, unlocked: true } : b));
      }

      // Also unlock basic badge "Iniciante Consciente" if not unlocked
      if (!updatedProfile.badges.includes('badge-1')) {
        updatedProfile.badges = [...updatedProfile.badges, 'badge-1'];
        setBadges(prev => prev.map(b => b.id === 'badge-1' ? { ...b, unlocked: true } : b));
      }

      return updatedProfile;
    });

    // Record answered question in state
    const currentQ = QUIZ_QUESTIONS.find(q => q.badgeToUnlock === badgeIdToUnlock) || QUIZ_QUESTIONS[0];
    if (!answeredQuestions.includes(currentQ.id)) {
      setAnsweredQuestions(prev => [...prev, currentQ.id]);
    }
  };

  // RESET QUIZ STATE FOR PRACTICE
  const handleResetQuiz = () => {
    setAnsweredQuestions([]);
  };

  // DISCUSS ECO-INNOVATION IN CHAT AT once
  const handleDiscussInnovation = (discussPrompt: string) => {
    setActiveTab('chat');
    handleSendMessage(discussPrompt);
  };

  // localized dynamic formatted dates
  const formattedDate = new Date().toLocaleDateString('pt-BR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long'
  });

  return (
    <div className="flex flex-col md:flex-row h-dvh min-h-dvh md:h-screen w-full bg-[#F2F4F0] font-sans text-[#2E3B23] overflow-hidden relative">
      
      {/* Dynamic Celebrating LEVEL-UP Modal */}
      <AnimatePresence>
        {levelUpModal?.show && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-3xl p-6 max-w-sm w-full text-center border-2 border-forest relative shadow-2xl space-y-4"
            >
              <button 
                onClick={() => setLevelUpModal(null)}
                className="absolute top-4 right-4 text-earth/50 hover:text-earth cursor-pointer p-1 rounded-full hover:bg-clay"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="w-16 h-16 bg-forest rounded-full mx-auto flex items-center justify-center text-3xl shadow-md border-2 border-tan">
                🎉
              </div>
              
              <div className="space-y-1">
                <span className="text-[10px] font-mono font-bold text-wood uppercase tracking-widest block">Novo Avanço</span>
                <h3 className="text-xl font-serif font-bold text-earth">Subiu de Nível!</h3>
                <p className="text-xs text-earth/70">
                  Parabéns! Suas atitudes ecológicas inteligentes te elevaram para o patamar de:
                </p>
                <span className="inline-block bg-clay px-3 py-1.5 rounded-xl text-xs font-bold text-forest border border-moss mt-2">
                  Protetor Verde - Nível {levelUpModal.level}
                </span>
              </div>

              <button
                onClick={() => setLevelUpModal(null)}
                className="w-full py-2.5 bg-forest hover:bg-forest/90 text-white font-bold rounded-xl text-xs transition duration-150 cursor-pointer shadow-xs"
              >
                Continuar Salvando o Planeta
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Natural Tones Side Navigation Menu */}
      <nav className="hidden md:flex w-20 bg-[#4F7942] flex-col items-center py-8 gap-10 shadow-lg justify-between flex-shrink-0">
        
        {/* Top Header Logo */}
        <div className="w-12 h-12 bg-[#8A9A5B] rounded-2xl flex items-center justify-center text-white text-base font-serif font-bold italic shadow-xs select-none">
          E
        </div>

        {/* Mid Navigation Icons Group container */}
        <div className="flex flex-col gap-6 flex-1 justify-center">
          {/* Chat Nav link */}
          <button
            onClick={() => setActiveTab('chat')}
            className={`flex flex-col items-center gap-1.5 transition duration-150 relative cursor-pointer group p-1.5 rounded-xl ${
              activeTab === 'chat' ? 'opacity-100 text-white scale-105' : 'opacity-65 text-white/80 hover:opacity-100'
            }`}
            title="EcoBot Chat Inteligente"
            id="nav-chat-btn"
          >
            <div className={`p-2.5 rounded-xl transition duration-150 ${activeTab === 'chat' ? 'bg-[#8A9A5B] shadow-inner border border-white/20' : 'bg-transparent'}`}>
              <MessageSquare className="w-5 h-5" />
            </div>
            <span className="text-[9px] font-bold uppercase tracking-wider">CHAT</span>
          </button>

          {/* Gamification Tasks Nav link */}
          <button
            onClick={() => setActiveTab('tasks')}
            className={`flex flex-col items-center gap-1.5 transition duration-150 relative cursor-pointer group p-1.5 rounded-xl ${
              activeTab === 'tasks' ? 'opacity-100 text-white scale-105' : 'opacity-65 text-white/80 hover:opacity-100'
            }`}
            title="Gamificação e Ações Diárias"
            id="nav-tasks-btn"
          >
            <div className={`p-2.5 rounded-xl transition duration-150 ${activeTab === 'tasks' ? 'bg-[#8A9A5B] shadow-inner border border-white/20' : 'bg-transparent'}`}>
              <CheckSquare className="w-5 h-5" />
            </div>
            <span className="text-[9px] font-bold uppercase tracking-wider">TAREFAS</span>
          </button>

          {/* Quiz Nav link */}
          <button
            onClick={() => setActiveTab('quiz')}
            className={`flex flex-col items-center gap-1.5 transition duration-150 relative cursor-pointer group p-1.5 rounded-xl ${
              activeTab === 'quiz' ? 'opacity-100 text-white scale-105' : 'opacity-65 text-white/80 hover:opacity-100'
            }`}
            title="Quiz e Medalhas"
            id="nav-quiz-btn"
          >
            <div className={`p-2.5 rounded-xl transition duration-150 ${activeTab === 'quiz' ? 'bg-[#8A9A5B] shadow-inner border border-white/20' : 'bg-transparent'}`}>
              <HelpCircle className="w-5 h-5" />
            </div>
            <span className="text-[9px] font-bold uppercase tracking-wider">QUIZ</span>
          </button>

          {/* Innovations/Green Tech Nav link */}
          <button
            onClick={() => setActiveTab('innovations')}
            className={`flex flex-col items-center gap-1.5 transition duration-150 relative cursor-pointer group p-1.5 rounded-xl ${
              activeTab === 'innovations' ? 'opacity-100 text-white scale-105' : 'opacity-65 text-white/80 hover:opacity-100'
            }`}
            title="Inovações Tecnológicas"
            id="nav-innovations-btn"
          >
            <div className={`p-2.5 rounded-xl transition duration-150 ${activeTab === 'innovations' ? 'bg-[#8A9A5B] shadow-inner border border-white/20' : 'bg-transparent'}`}>
              <BookOpen className="w-5 h-5" />
            </div>
            <span className="text-[9px] font-bold uppercase tracking-wider">BIBLIO</span>
          </button>

          {/* Leaderboard community link */}
          <button
            onClick={() => setActiveTab('leaderboard')}
            className={`flex flex-col items-center gap-1.5 transition duration-150 relative cursor-pointer group p-1.5 rounded-xl ${
              activeTab === 'leaderboard' ? 'opacity-100 text-white scale-105' : 'opacity-65 text-white/80 hover:opacity-100'
            }`}
            title="Ranking da Comunidade"
            id="nav-leaderboard-btn"
          >
            <div className={`p-2.5 rounded-xl transition duration-150 ${activeTab === 'leaderboard' ? 'bg-[#8A9A5B] shadow-inner border border-white/20' : 'bg-transparent'}`}>
              <User className="w-5 h-5" />
            </div>
            <span className="text-[9px] font-bold uppercase tracking-wider">RANKS</span>
          </button>
        </div>


      </nav>

      {/* Main Workspace Frame */}
      <main className={`flex-1 flex flex-col p-3 sm:p-4 md:p-6 pb-20 md:pb-6 gap-3 sm:gap-4 md:gap-6 min-w-0 ${
        activeTab === 'chat' ? 'h-full overflow-hidden' : 'overflow-y-auto'
      }`}>
        
        {/* Aesthetic Premium Header Bar */}
        <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-white p-3.5 sm:p-5 rounded-2xl sm:rounded-3xl shadow-xs border border-[#E0E4D9] gap-3 sm:gap-4">
          <div>
            <div className="flex items-center gap-2 text-[#4F7942] font-semibold text-[10px] sm:text-xs uppercase tracking-wider">
              <Calendar className="w-3.5 h-3.5 text-sage" />
              <span>{formattedDate}</span>
            </div>
            <h1 className="text-lg sm:text-2xl font-serif font-bold text-[#4F7942] tracking-tight mt-0.5 sm:mt-1">EcoBot Dashboard</h1>
            <p className="text-xs text-earth/65 hidden sm:block">Elevando o planeta através de ciência, inovação e mudança real.</p>
          </div>

          <div className="flex items-center gap-3 sm:gap-6 text-xs font-sans w-full sm:w-auto justify-between sm:justify-end border-t sm:border-t-0 pt-2 sm:pt-0 border-clay/60">
            {/* dynamic impact statistics container */}
            <div className="text-right">
              <p className="text-[9px] sm:text-[10px] uppercase tracking-wider text-earth/50 font-bold">CO2 Evitado Total</p>
              <p className="text-sm sm:text-base font-bold text-[#4F7942] font-mono flex items-center justify-end gap-1 sm:gap-1.5">
                <Cloud className="w-3.5 h-3.5 text-sage" />
                <span>{(userProfile.totalImpact.co2 / 1000).toFixed(2)} kg</span>
                <span className="text-[9px] sm:text-[10px] text-sage font-sans font-bold block bg-[#E0E4D9]/40 px-1 py-0.5 rounded border border-[#E0E4D9]">
                  ↓ CO2
                </span>
              </p>
            </div>

            {/* dynamic cumulative points level container */}
            <div className="text-right border-l border-clay pl-4 sm:pl-6 min-w-[100px] sm:min-w-[120px]">
              <p className="text-[9px] sm:text-[10px] uppercase tracking-wider text-earth/50 font-bold">Pontuação Geral</p>
              <p className="text-sm sm:text-base font-bold text-wood font-mono flex items-center justify-end gap-1 sm:gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-tan animate-pulse" />
                <span>{userProfile.xp}</span>
                <span className="text-[9px] sm:text-[10px] text-earth/60 font-sans font-normal">xp</span>
              </p>
            </div>
          </div>
        </header>

        {/* Dynamic Naviguational Inner Body Frame */}
        <div className="flex-1 min-h-0 flex flex-col">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.15 }}
              className="flex-1 flex flex-col h-full w-full"
            >
              {activeTab === 'chat' && (
                <EcoChat 
                  messages={messages} 
                  onSendMessage={handleSendMessage} 
                  isPending={isPending} 
                  userProfile={userProfile}
                />
              )}

              {activeTab === 'tasks' && (
                <EcoTasks 
                  tasks={tasks} 
                  onCompleteTask={handleCompleteTask} 
                  userProfile={userProfile}
                />
              )}

              {activeTab === 'quiz' && (
                <EcoQuiz 
                  questions={QUIZ_QUESTIONS} 
                  badges={badges} 
                  userProfile={userProfile} 
                  onAnswerCorrect={handleAnswerCorrect}
                  onResetQuiz={handleResetQuiz}
                  answeredQuestions={answeredQuestions}
                />
              )}

              {activeTab === 'innovations' && (
                <EcoInnovations 
                  innovations={INITIAL_INNOVATIONS}
                  onDiscussInnovation={handleDiscussInnovation}
                />
              )}

              {activeTab === 'leaderboard' && (
                <Leaderboard 
                  level={userProfile.level} 
                  xp={userProfile.xp} 
                  badgesCount={badges.filter(b => b.unlocked).length}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </div>

      </main>

      {/* Bottom Navigation for Mobile Devices */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-[#4F7942] flex items-center justify-around py-1 px-1 border-t border-white/10 z-30 shadow-[0_-8px_20px_rgba(0,0,0,0.12)]">
        {/* Chat Tab */}
        <button
          onClick={() => setActiveTab('chat')}
          className={`flex flex-col items-center justify-center py-1.5 px-2.5 rounded-xl transition duration-150 cursor-pointer ${
            activeTab === 'chat' ? 'text-white scale-105 font-bold' : 'text-white/60 hover:text-white'
          }`}
          title="Chat"
          id="mobile-chat-btn"
        >
          <div className={`p-1.5 rounded-lg transition duration-150 ${activeTab === 'chat' ? 'bg-[#8A9A5B]' : 'bg-transparent'}`}>
            <MessageSquare className="w-5 h-5" />
          </div>
          <span className="text-[9px] tracking-wider mt-0.5">CHAT</span>
        </button>

        {/* Tasks Tab */}
        <button
          onClick={() => setActiveTab('tasks')}
          className={`flex flex-col items-center justify-center py-1.5 px-2.5 rounded-xl transition duration-150 cursor-pointer ${
            activeTab === 'tasks' ? 'text-white scale-105 font-bold' : 'text-white/60 hover:text-white'
          }`}
          title="Tarefas"
          id="mobile-tasks-btn"
        >
          <div className={`p-1.5 rounded-lg transition duration-150 ${activeTab === 'tasks' ? 'bg-[#8A9A5B]' : 'bg-transparent'}`}>
            <CheckSquare className="w-5 h-5" />
          </div>
          <span className="text-[9px] tracking-wider mt-0.5">TAREFAS</span>
        </button>

        {/* Quiz Tab */}
        <button
          onClick={() => setActiveTab('quiz')}
          className={`flex flex-col items-center justify-center py-1.5 px-2.5 rounded-xl transition duration-150 cursor-pointer ${
            activeTab === 'quiz' ? 'text-white scale-105 font-bold' : 'text-white/60 hover:text-white'
          }`}
          title="Quiz"
          id="mobile-quiz-btn"
        >
          <div className={`p-1.5 rounded-lg transition duration-150 ${activeTab === 'quiz' ? 'bg-[#8A9A5B]' : 'bg-transparent'}`}>
            <HelpCircle className="w-5 h-5" />
          </div>
          <span className="text-[9px] tracking-wider mt-0.5">QUIZ</span>
        </button>

        {/* Library Tab */}
        <button
          onClick={() => setActiveTab('innovations')}
          className={`flex flex-col items-center justify-center py-1.5 px-2.5 rounded-xl transition duration-150 cursor-pointer ${
            activeTab === 'innovations' ? 'text-white scale-105 font-bold' : 'text-white/60 hover:text-white'
          }`}
          title="Inovações"
          id="mobile-library-btn"
        >
          <div className={`p-1.5 rounded-lg transition duration-150 ${activeTab === 'innovations' ? 'bg-[#8A9A5B]' : 'bg-transparent'}`}>
            <BookOpen className="w-5 h-5" />
          </div>
          <span className="text-[9px] tracking-wider mt-0.5">BIBLIO</span>
        </button>

        {/* Leaderboard Tab */}
        <button
          onClick={() => setActiveTab('leaderboard')}
          className={`flex flex-col items-center justify-center py-1.5 px-2.5 rounded-xl transition duration-150 cursor-pointer ${
            activeTab === 'leaderboard' ? 'text-white scale-105 font-bold' : 'text-white/60 hover:text-white'
          }`}
          title="Desempenho"
          id="mobile-ranks-btn"
        >
          <div className={`p-1.5 rounded-lg transition duration-150 ${activeTab === 'leaderboard' ? 'bg-[#8A9A5B]' : 'bg-transparent'}`}>
            <User className="w-5 h-5" />
          </div>
          <span className="text-[9px] tracking-wider mt-0.5">RANKS</span>
        </button>
      </nav>
    </div>
  );
}
