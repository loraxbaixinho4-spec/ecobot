import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle, Zap, Droplet, Cloud, Trash2, Trophy, Award, Flame, Star } from 'lucide-react';
import { Task, UserProfile } from '../types';

interface EcoTasksProps {
  tasks: Task[];
  onCompleteTask: (id: string) => void;
  userProfile: UserProfile;
}

export const EcoTasks: React.FC<EcoTasksProps> = ({
  tasks,
  onCompleteTask,
  userProfile
}) => {
  // Progress ratio calculation
  const percentageToNextLevel = Math.min((userProfile.xp / userProfile.nextLevelXp) * 100, 100);

  // Group helpers for stats styling
  const stats = [
    {
      title: 'CO2 Poupado',
      value: (userProfile.totalImpact.co2 / 1000).toFixed(2),
      unit: 'kg de CO2',
      icon: Cloud,
      color: 'text-sky-700 bg-sky-50 border-sky-100'
    },
    {
      title: 'Água Poupada',
      value: userProfile.totalImpact.water,
      unit: 'Litros',
      icon: Droplet,
      color: 'text-blue-700 bg-blue-50 border-blue-100'
    },
    {
      title: 'Energia Pouco Usada',
      value: (userProfile.totalImpact.energy / 1000).toFixed(2),
      unit: 'kWh',
      icon: Zap,
      color: 'text-amber-700 bg-amber-50 border-amber-100'
    },
    {
      title: 'Lixo Evitado',
      value: userProfile.totalImpact.waste,
      unit: 'g de resíduos',
      icon: Trash2,
      color: 'text-forest bg-clay border-moss'
    }
  ];

  return (
    <div className="space-y-6" id="gamification-container">
      {/* Visual Gamification Level Banner - Natural Tones Gradient */}
      <div className="bg-gradient-to-br from-forest to-wood rounded-2xl sm:rounded-3xl p-4 sm:p-6 text-white border border-forest/25 shadow-sm relative overflow-hidden">
        {/* Decorative dynamic circles */}
        <div className="absolute top-0 right-0 w-44 h-44 bg-white/10 rounded-full blur-2xl"></div>
        <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-white/5 rounded-full blur-xl"></div>

        <div className="relative flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-3 flex-1 w-full">
            <div className="flex items-center gap-2.5">
              <span className="p-1.5 sm:p-2 bg-white/20 rounded-xl border border-white/20 shadow-inner">
                <Trophy className="w-4 h-4 sm:w-5 sm:h-5 text-tan" />
              </span>
              <span className="text-[10px] sm:text-xs uppercase tracking-widest font-mono text-clay font-semibold">Gamificação & Impacto Positivo</span>
            </div>
            
            <div className="space-y-1">
              <h1 className="text-xl sm:text-2xl font-serif font-bold tracking-tight">Seu Nível: Protetor Verde {userProfile.level}</h1>
              <p className="text-xs text-clay/85 font-medium">Você já realizou {userProfile.completedTasksCount} ações sustentáveis diárias com sucesso!</p>
            </div>

            {/* Level progress bar */}
            <div className="space-y-1 pt-1 max-w-md w-full">
              <div className="flex justify-between text-[10px] sm:text-xs font-mono text-clay/90">
                <span>{userProfile.xp} XP</span>
                <span>{userProfile.nextLevelXp} XP para Nível {userProfile.level + 1}</span>
              </div>
              <div className="h-2.5 bg-white/10 rounded-full overflow-hidden border border-white/15">
                <motion.div
                  className="h-full bg-linear-to-r from-tan to-sage rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${percentageToNextLevel}%` }}
                  transition={{ duration: 1, ease: 'easeOut' }}
                />
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2.5 bg-white/15 border border-white/10 px-3.5 py-3 sm:px-4 sm:py-3.5 rounded-2xl shadow-xs self-stretch sm:self-auto justify-center sm:justify-start">
            <Award className="w-5 h-5 sm:w-6 sm:h-6 text-tan" />
            <div>
              <div className="text-[10px] sm:text-xs text-clay font-semibold uppercase tracking-wider">Selos Ativos</div>
              <div className="text-sm sm:text-base font-bold font-mono text-white">{userProfile.badges.length} Desbloqueados</div>
            </div>
          </div>
        </div>
      </div>

      {/* Sustainable Impact Visualization cards */}
      <h3 className="text-xs font-bold text-earth/80 mt-6 uppercase tracking-wider pl-1 font-sans">
        Impacto Ecológico Estimado Acumulado
      </h3>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {stats.map((s, index) => {
          const IconComponent = s.icon;
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="p-3.5 rounded-2xl border border-moss bg-white shadow-xs flex items-center gap-3.5"
            >
              <div className={`p-2 rounded-xl border flex-shrink-0 ${s.color}`}>
                <IconComponent className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div className="space-y-0.5 min-w-0">
                <span className="text-[10px] sm:text-[11px] font-bold text-earth/60 uppercase tracking-tight block truncate text-ellipsis">{s.title}</span>
                <span className="text-base sm:text-lg font-bold font-mono text-earth tracking-tight block truncate">
                  {s.value}
                </span>
                <span className="text-[9px] sm:text-[10px] text-sage font-bold block uppercase tracking-wide">
                  {s.unit}
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Tasks checklist section */}
      <div className="bg-white rounded-2xl sm:rounded-3xl border border-moss p-4 sm:p-6 space-y-4">
        <div>
          <h2 className="text-base sm:text-lg font-serif font-bold text-earth flex items-center gap-2">
            <Star className="w-4 h-4 sm:w-5 sm:h-5 text-forest" />
            Ações Sustentáveis do Dia
          </h2>
          <p className="text-xs text-earth/70">
            Cada compromisso diário gera um ganho no mundo real. Complete as tarefas abaixo para acumular impacto e subir no ranking ecológico.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          {tasks.map((task) => {
            const isCompleted = task.completedToday;
            // Icon select helper
            const getCategoryIcon = (category: string) => {
              switch (category) {
                case 'energy': return <Zap className={`w-5 h-5 ${isCompleted ? 'text-tan' : 'text-earth/40'}`} />;
                case 'water': return <Droplet className={`w-5 h-5 ${isCompleted ? 'text-blue-500' : 'text-earth/40'}`} />;
                case 'co2': return <Cloud className={`w-5 h-5 ${isCompleted ? 'text-sage' : 'text-earth/40'}`} />;
                default: return <Trash2 className={`w-5 h-5 ${isCompleted ? 'text-forest' : 'text-earth/40'}`} />;
              }
            };

            return (
              <div
                key={task.id}
                className={`p-4 rounded-2xl border transition duration-150 flex flex-col justify-between gap-3 relative ${
                  isCompleted
                    ? 'bg-clay/45 border-sage/40'
                    : 'bg-white border-moss hover:border-sage'
                }`}
              >
                <div className="flex gap-3">
                  <div className={`p-2.5 rounded-xl ${
                    isCompleted ? 'bg-clay border border-moss' : 'bg-clay/20 border border-moss'
                  }`}>
                    {getCategoryIcon(task.category)}
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h4 className={`text-sm font-bold leading-tight ${isCompleted ? 'text-earth/40 line-through' : 'text-earth'}`}>
                        {task.title}
                      </h4>
                      {task.historyCount > 0 && (
                        <span className="inline-flex items-center gap-0.5 text-[9px] bg-clay text-forest font-mono px-1.5 py-0.5 rounded-full font-bold border border-moss">
                          <Flame className="w-2.5 h-2.5 text-orange-600 fill-orange-500" />
                          {task.historyCount}x
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-earth/70 leading-snug">
                      {task.description}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-clay pt-3 mt-1">
                  {/* Impact detail Tag */}
                  <div className="font-mono text-[10px] text-wood bg-clay px-2.5 py-1 rounded-md font-semibold border border-moss">
                    Salva: {task.impactValue} {task.unit}
                  </div>

                  {/* Complete Button */}
                  <button
                    onClick={() => onCompleteTask(task.id)}
                    disabled={isCompleted}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-bold text-xs transition duration-150 cursor-pointer ${
                      isCompleted
                        ? 'bg-clay/50 text-sage cursor-default border border-moss'
                        : 'bg-forest hover:bg-forest/90 text-white shadow-xs'
                    }`}
                  >
                    {isCompleted ? (
                      <>
                        <CheckCircle className="w-3.5 h-3.5" />
                        <span>Concluída hoje</span>
                      </>
                    ) : (
                      <>
                        <span>Realizar Tarefa</span>
                        <span className="font-mono text-[10px] bg-white/20 px-1 py-0.5 rounded text-white font-bold">+{task.xpReward} XP</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
