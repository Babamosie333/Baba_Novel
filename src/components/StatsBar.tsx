interface Props {
  level: number;
  stats: { strength: number; magic: number; agility: number };
}

export default function StatsBar({ level, stats }: Props) {
  return (
    <div className="flex flex-col sm:flex-row gap-4 p-4 bg-black/50 backdrop-blur-md rounded-2xl border border-indigo-500/30 w-full sm:w-auto">
      <div className="flex items-center gap-2 text-lg font-bold">
        <span>Lv</span><span className="text-2xl text-yellow-400">{level}</span>
      </div>
      <div className="flex gap-4">
        <div>⚔️ {stats.strength}</div>
        <div>🔥 {stats.magic}</div>
        <div>🗡️ {stats.agility}</div>
      </div>
    </div>
  );
}
