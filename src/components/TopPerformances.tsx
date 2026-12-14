import React, { useMemo, useState } from 'react';
import { Zap } from 'lucide-react';
import { Game } from '../types';
import { PERFORMANCE_STATS, PerformanceStatKey, computeTopPerformances } from '../services/leaderboards';
import { PlayerAvatar, TeamLogo } from './Media';

/** The best single-game performances among `games`, tabbed by stat. */
export const TopPerformances: React.FC<{
  games: Game[];
  onSelectGame: (game: Game) => void;
  className?: string;
}> = ({ games, onSelectGame, className = '' }) => {
  const [perfStat, setPerfStat] = useState<PerformanceStatKey>('pts');
  const topPerformances = useMemo(() => computeTopPerformances(games, perfStat, 6), [games, perfStat]);
  const perfMeta = PERFORMANCE_STATS.find(s => s.key === perfStat)!;

  return (
    <div className={`${className} bg-[#14161f]/90 border border-[#2a2f42] rounded-3xl p-6 shadow-xl shadow-[#0b0c12]/40`}>
      <div className="flex flex-col gap-3 mb-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Zap className="w-5 h-5 text-[#b4bffd]" />
            <h3 className="text-xl font-black text-white tracking-tight">Top Performances Witnessed</h3>
          </div>
          <span className="text-xs text-[#6f7bdc] font-semibold hidden sm:inline">Single game highs</span>
        </div>

        {/* Stat tabs */}
        <div className="flex flex-wrap items-center gap-1 bg-[#0b0c12] p-1 rounded-xl border border-[#2a2f42] text-xs">
          {PERFORMANCE_STATS.map(s => (
            <button
              key={s.key}
              onClick={() => setPerfStat(s.key)}
              className={`px-2.5 py-1 rounded-lg font-semibold transition-colors ${
                perfStat === s.key ? 'bg-[#8b9bf5] text-[#14161f]' : 'text-slate-300 hover:text-white'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {topPerformances.map((perf, index) => (
          <div
            key={`${perf.playerName}-${perf.gameId}-${index}`}
            onClick={() => {
              const targetGame = games.find(g => g.id === perf.gameId);
              if (targetGame) onSelectGame(targetGame);
            }}
            className="group p-4 bg-[#0b0c12]/80 hover:bg-[#1e2230] border border-[#2a2f42]/80 hover:border-[#6f7bdc]/80 rounded-2xl cursor-pointer transition-all flex items-center justify-between gap-3"
          >
            <div className="flex items-center space-x-3 min-w-0">
              <div className="relative shrink-0">
                <PlayerAvatar name={perf.playerName} size={48} />
                <span className="absolute -top-1 -left-1 w-5 h-5 rounded-full bg-[#14161f] border border-[#6f7bdc] text-[10px] font-black text-[#b4bffd] flex items-center justify-center">
                  {index + 1}
                </span>
              </div>
              <div className="min-w-0">
                <div className="font-bold text-white group-hover:text-[#b4bffd] transition-colors truncate">
                  {perf.playerName}
                </div>
                <div className="flex items-center space-x-1.5 text-xs text-slate-300 mt-0.5 min-w-0">
                  <TeamLogo name={perf.teamName} size={16} />
                  <span className="truncate">{perf.teamName}</span>
                </div>
                <div className="text-[11px] text-slate-400 mt-0.5 truncate">
                  {perf.gameDate} • {perf.detail}
                </div>
              </div>
            </div>

            <div className="shrink-0 text-right">
              <div className="text-2xl font-black text-[#b4bffd]">
                {perf.value}
              </div>
              <div className="text-[10px] uppercase font-bold text-[#6f7bdc] tracking-wider">{perfMeta.short}</div>
            </div>
          </div>
        ))}
        {topPerformances.length === 0 && (
          <p className="text-xs text-slate-400 italic sm:col-span-2">No {perfMeta.label.toLowerCase()} recorded yet.</p>
        )}
      </div>
    </div>
  );
};
