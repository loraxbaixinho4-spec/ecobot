import React from 'react';
import { motion } from 'motion/react';
import { Users, Medal, ArrowUp, Zap } from 'lucide-react';
import { LeaderboardUser } from '../types';

interface LeaderboardProps {
  level: number;
  xp: number;
  badgesCount: number;
}

export const Leaderboard: React.FC<LeaderboardProps> = ({
  level,
  xp,
  badgesCount
}) => {
  // Mock ecological citizens in the community
  const baseLeaderboard: LeaderboardUser[] = [
    { id: 'leader-1', name: 'Beatriz Albuquerque', level: 14, xp: 4500, badgesCount: 5, avatarColor: 'bg-forest/25 text-forest border border-forest/40 font-semibold' },
    { id: 'leader-2', name: 'Thiago Silva Santos', level: 12, xp: 3750, badgesCount: 4, avatarColor: 'bg-sage/25 text-sage border border-sage/40 font-semibold' },
    { id: 'leader-3', name: 'Marina Lins Ferraz', level: 9, xp: 2800, badgesCount: 3, avatarColor: 'bg-wood/25 text-wood border border-wood/40 font-semibold' },
    { id: 'leader-4', name: 'Carlos Eduardo Ramos', level: 7, xp: 1950, badgesCount: 2, avatarColor: 'bg-tan/30 text-wood border border-tan/50 font-semibold' },
    { id: 'leader-5', name: 'Amanda Rocha Costa', level: 4, xp: 1250, badgesCount: 2, avatarColor: 'bg-clay text-earth/70 border border-moss font-semibold' },
  ];

  // Inject current user dynamic statistics
  const currentUser: LeaderboardUser = {
    id: 'user-current',
    name: 'Você (EcoCidadão)',
    level: level,
    xp: xp,
    badgesCount: badgesCount,
    avatarColor: 'bg-forest text-white font-bold border-2 border-tan ring-4 ring-forest/20',
    isCurrentUser: true,
  };

  // Combine and sort by XP descending
  const sortedUsers = [...baseLeaderboard, currentUser].sort((a, b) => b.xp - a.xp);

  // Assign fresh ranks
  const rankedUsers = sortedUsers.map((user, idx) => ({
    ...user,
    position: idx + 1
  }));

  const userRankPosition = rankedUsers.find(u => u.isCurrentUser)?.position || 6;

  return (
    <div className="space-y-6" id="community-leaderboard">
      {/* Visual Rank Summary Banner */}
      <div className="bg-gradient-to-br from-clay via-clay/60 to-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 border border-moss shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-forest font-bold text-xs uppercase tracking-wider">
            <Users className="w-4 h-4 text-forest" />
            <span>Sua Posição na Comunidade</span>
          </div>
          <h2 className="text-lg sm:text-xl font-bold font-serif text-earth flex items-center gap-2 flex-wrap">
            Engajamento da Comunidade
            <span className="text-[11px] px-2.5 py-0.5 bg-forest text-white rounded-full font-mono font-bold tracking-tight inline-block">
              #{userRankPosition}º Lugar
            </span>
          </h2>
          <p className="text-xs text-earth/70 leading-relaxed">
            Consolide bons hábitos diários, responda aos questionários e garanta XP para crescer no ranking de engajamento!
          </p>
        </div>

        <div className="flex sm:flex items-center gap-1.5 p-3 bg-white border border-moss rounded-2xl font-mono text-xs text-wood font-bold shadow-xs self-start sm:self-auto">
          <ArrowUp className="w-4 h-4 text-forest animate-bounce" />
          <span>+{rankedUsers.find(u => u.isCurrentUser)?.xp} XP acumulados</span>
        </div>
      </div>

      {/* Ranks list */}
      <div className="bg-white rounded-2xl sm:rounded-3xl border border-moss overflow-hidden shadow-xs">
        <div className="px-4 py-3 sm:px-6 sm:py-4 bg-clay/35 border-b border-moss flex items-center justify-between">
          <h3 className="font-bold text-earth text-xs sm:text-sm">Painel de Liderança EcoCidadã</h3>
          <span className="text-[9px] sm:text-[10px] font-mono text-earth/50 uppercase tracking-widest font-semibold">Atualizado • Tempo Real</span>
        </div>

        <div className="divide-y divide-clay">
          {rankedUsers.map((user) => {
            const isTop3 = user.position <= 3;
            const getMedalColor = (pos: number) => {
              if (pos === 1) return 'text-amber-500 bg-amber-50 border border-amber-200';
              if (pos === 2) return 'text-slate-400 bg-slate-50 border border-slate-200';
              return 'text-amber-850 bg-amber-50/50 border border-amber-100';
            };

            return (
              <div
                key={user.id}
                className={`px-4 py-3 sm:px-6 sm:py-4 flex items-center justify-between transition duration-150 gap-2 ${
                  user.isCurrentUser ? 'bg-clay/45 font-medium' : 'hover:bg-clay/10'
                }`}
              >
                <div className="flex items-center gap-2.5 sm:gap-4 min-w-0">
                  {/* Position number or medal tag */}
                  <div className="w-6 sm:w-8 flex items-center justify-center font-mono flex-shrink-0">
                    {isTop3 ? (
                      <span className={`p-1 sm:p-1.5 rounded-full ${getMedalColor(user.position)}`}>
                        <Medal className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      </span>
                    ) : (
                      <span className="text-xs text-earth/40 font-bold">
                        {user.position}º
                      </span>
                    )}
                  </div>

                  {/* Avatar */}
                  <div className={`w-8 h-8 sm:w-8.5 sm:h-8.5 rounded-full flex items-center justify-center font-bold text-[10px] sm:text-xs select-none shadow-3xs flex-shrink-0 ${user.avatarColor}`}>
                    {user.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
                  </div>

                  {/* Name and Level */}
                  <div className="min-w-0">
                    <h4 className={`text-xs sm:text-sm truncate select-all ${user.isCurrentUser ? 'text-forest font-bold' : 'text-earth font-bold'}`}>
                      {user.name}
                      {user.isCurrentUser && (
                        <span className="ml-1 font-sans font-bold text-[8px] bg-forest text-white px-1.5 py-0.5 rounded-full uppercase tracking-wider inline-block">
                          Você
                        </span>
                      )}
                    </h4>
                    <p className="text-[10px] sm:text-[11px] text-earth/60 truncate">Nível {user.level} • {user.badgesCount} Selos</p>
                  </div>
                </div>

                <div className="text-right space-y-0.5 font-mono flex-shrink-0">
                  <span className="text-[9px] sm:text-[10px] text-earth/50 font-bold uppercase tracking-wider block">XP TOTAL</span>
                  <div className="flex items-center justify-end gap-1 text-[11px] sm:text-xs font-bold text-earth">
                    <Zap className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-tan fill-tan" />
                    <span>{user.xp} XP</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
