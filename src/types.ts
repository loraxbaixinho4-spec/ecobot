export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  sources?: { title: string; url: string }[];
}

export type ImpactCategory = 'energy' | 'water' | 'co2' | 'waste';

export interface Task {
  id: string;
  title: string;
  description: string;
  category: ImpactCategory;
  impactValue: number; // e.g., 200 (g or liters or Wh)
  unit: string; // e.g., 'g de CO2', 'Litros', 'Wh', 'g de resíduos'
  xpReward: number;
  completedToday: boolean;
  historyCount: number; // cumulative completions
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string; // lucide class string or name
  color: string; // color styling class e.g., 'bg-emerald-100 text-emerald-800'
  requirement: string;
  unlocked: boolean;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number; // index of target correct option
  explanation: string;
  xpReward: number;
  badgeToUnlock?: string; // badge id unlocked on correct response
}

export interface LeaderboardUser {
  id: string;
  name: string;
  level: number;
  xp: number;
  badgesCount: number;
  avatarColor: string;
  isCurrentUser?: boolean;
}

export interface EcoInnovation {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  efficacy: string; // e.g. "Alta (90% de captura)"
  category: string;
  details: string[];
  discussPrompt: string; // standard autofill prompt for discussion with EcoBot
  iconName: string;
}

export interface UserProfile {
  level: number;
  xp: number;
  nextLevelXp: number;
  totalImpact: {
    co2: number; // in g
    water: number; // in liters
    energy: number; // in Wh
    waste: number; // in g
  };
  badges: string[]; // Badge IDs
  completedTasksCount: number;
}
