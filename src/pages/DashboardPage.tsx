import { useMemo } from 'react';
import { useSports } from '@/context/SportsContext';
import { Users, Trophy, Swords, Medal, Activity, TrendingUp } from 'lucide-react';
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { motion } from 'framer-motion';
import { SportType, SPORT_COLORS } from '@/types/sports';

const PIE_COLORS = ['#16a34a', '#2563eb', '#f59e0b', '#ea580c', '#8b5cf6', '#06b6d4'];

export default function DashboardPage() {
  const { teams, players, matches, tournaments } = useSports();

  const stats = useMemo(() => {
    const liveMatches = matches.filter(m => m.status === 'Live');
    const upcomingMatches = matches.filter(m => m.status === 'Upcoming');
    const activePlayers = players.filter(p => p.status === 'Active');
    const injuredPlayers = players.filter(p => p.status === 'Injured');
    const ongoingTournaments = tournaments.filter(t => t.status === 'Ongoing');
    return { liveMatches, upcomingMatches, activePlayers, injuredPlayers, ongoingTournaments };
  }, [matches, players, tournaments]);

  const teamsBySport = useMemo(() => {
    const counts: Record<string, number> = {};
    teams.forEach(t => { counts[t.sport] = (counts[t.sport] || 0) + 1; });
    return Object.entries(counts).map(([name, value]) => ({ name, value }));
  }, [teams]);

  const winRateData = useMemo(() => {
    return teams.map(t => ({
      name: t.name,
      wins: t.wins,
      losses: t.losses,
      draws: t.draws,
    })).sort((a, b) => b.wins - a.wins).slice(0, 6);
  }, [teams]);

  const topPlayers = useMemo(() => {
    return [...players].sort((a, b) => b.rating - a.rating).slice(0, 5);
  }, [players]);

  const recentMatches = useMemo(() => {
    return [...matches]
      .filter(m => m.status === 'Completed' || m.status === 'Live')
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .slice(0, 4);
  }, [matches]);

  const kpis = [
    { label: 'Total Teams', value: teams.length, icon: Users, color: 'bg-kpi-blue/10 text-kpi-blue' },
    { label: 'Active Players', value: stats.activePlayers.length, icon: Medal, color: 'bg-kpi-green/10 text-kpi-green' },
    { label: 'Live Matches', value: stats.liveMatches.length, icon: Activity, color: 'bg-kpi-red/10 text-kpi-red' },
    { label: 'Upcoming', value: stats.upcomingMatches.length, icon: Swords, color: 'bg-kpi-amber/10 text-kpi-amber' },
    { label: 'Tournaments', value: stats.ongoingTournaments.length, icon: Trophy, color: 'bg-kpi-purple/10 text-kpi-purple' },
    { label: 'Injured', value: stats.injuredPlayers.length, icon: TrendingUp, color: 'bg-kpi-teal/10 text-kpi-teal' },
  ];

  return (
    <div className="space-y-6 max-w-[1400px]">
      <div>
        <h1 className="page-title">Dashboard Overview</h1>
        <p className="text-sm text-muted-foreground mt-1">Welcome back! Here's your sports management overview.</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {kpis.map((kpi, i) => (
          <motion.div
            key={kpi.label}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06, duration: 0.4, ease: [0.2, 0, 0, 1] }}
            className="kpi-card"
          >
            <div className={`h-9 w-9 rounded-lg flex items-center justify-center ${kpi.color} mb-3`}>
              <kpi.icon className="h-4 w-4" />
            </div>
            <p className="kpi-value">{kpi.value}</p>
            <p className="text-xs text-muted-foreground mt-1">{kpi.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="card-base p-5 lg:col-span-2"
        >
          <h3 className="section-title mb-4">Team Performance</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={winRateData} margin={{ top: 5, right: 5, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220 18% 90%)" />
                <XAxis dataKey="name" tick={{ fontSize: 10 }} stroke="hsl(220 12% 50%)" />
                <YAxis tick={{ fontSize: 11 }} stroke="hsl(220 12% 50%)" />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Bar dataKey="wins" fill="hsl(142 60% 40%)" radius={[4, 4, 0, 0]} name="Wins" />
                <Bar dataKey="losses" fill="hsl(0 72% 51%)" radius={[4, 4, 0, 0]} name="Losses" />
                <Bar dataKey="draws" fill="hsl(38 92% 50%)" radius={[4, 4, 0, 0]} name="Draws" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="card-base p-5"
        >
          <h3 className="section-title mb-4">Teams by Sport</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={teamsBySport} cx="50%" cy="50%" innerRadius="35%" outerRadius="65%" dataKey="value" nameKey="name" label={({ name }) => name}>
                  {teamsBySport.map((entry, i) => (
                    <Cell key={i} fill={SPORT_COLORS[entry.name as SportType] || PIE_COLORS[i % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: 11 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Top Players */}
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="card-base p-5">
          <h3 className="section-title mb-4">Top Rated Players</h3>
          <div className="space-y-3">
            {topPlayers.map((player, i) => (
              <div key={player.id} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="h-7 w-7 rounded-md bg-primary/10 text-primary flex items-center justify-center text-xs font-bold">{i + 1}</span>
                  <div>
                    <span className="text-sm font-medium text-foreground">{player.name}</span>
                    <p className="text-[10px] text-muted-foreground">{player.teamName} · {player.sport}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-16 h-1.5 bg-secondary rounded-full overflow-hidden">
                    <div className="h-full bg-primary rounded-full" style={{ width: `${player.rating}%` }} />
                  </div>
                  <span className="text-sm tabular-nums font-semibold text-foreground">{player.rating}</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Recent Matches */}
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55 }} className="card-base p-5">
          <h3 className="section-title mb-4">Recent Matches</h3>
          <div className="space-y-3">
            {recentMatches.map(match => (
              <div key={match.id} className="flex items-center justify-between px-3 py-2.5 rounded-lg bg-secondary/50 border border-border">
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    {match.status === 'Live' && (
                      <span className="text-[10px] font-bold text-destructive uppercase live-pulse pl-3">Live</span>
                    )}
                    <span className="text-[10px] font-medium text-muted-foreground uppercase">{match.sport}</span>
                  </div>
                  <p className="text-sm font-medium text-foreground mt-0.5">
                    {match.teamAName} vs {match.teamBName}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold tabular-nums text-foreground font-display">
                    {match.scoreA} - {match.scoreB}
                  </p>
                  <p className="text-[10px] text-muted-foreground">{match.venue}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
