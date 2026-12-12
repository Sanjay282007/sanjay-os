import { Trophy } from 'lucide-react';
import { memo } from 'react';
import { achievements } from '../data/portfolio';

function AchievementsWindow() {
  return (
    <div className="p-6 bg-slate-900/40 h-full overflow-y-auto">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <Trophy className="text-yellow-400" /> Achievements.exe
        </h2>
      </div>
      <div className="grid gap-4">
        {achievements.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.text} className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all group">
              <Icon className={`${item.color} group-hover:scale-110 transition-transform`} size={24} />
              <span className="text-slate-200 font-medium font-mono text-sm">{item.text}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default memo(AchievementsWindow);
