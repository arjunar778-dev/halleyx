import { useSports } from '@/context/SportsContext';
import { useMemo } from 'react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis } from 'recharts';
import { motion } from 'framer-motion';
import { SportType, SPORT_COLORS } from '@/types/sports';

const COLORS = ['#16a34a', '#2563eb', '#f59e0b', '#ea580c', '#8b5cf6', '#06b6d4'];

export default function AnalyticsPage() {
  const { teams, players, matches, tournaments } = useSports();

  const matchesBySport = useMemo(() => {
    const counts: Record<string, { total: number; completed: number }> = {};
    matches.forEach(m => {
      if (!counts[m.sport]) counts[m.sport] = { total: 0, completed: 0 };
      counts[m.sport].total++;
      if (m.status === 'Completed') counts[m.sport].completed++;
    });
    return Object.entries(counts).map(([sport, data]) => ({ sport, ...data }));
  }, [matches]);

  const playersBySport = useMemo(() => {
    const counts: Record<string, number> = {};
    players.forEach(p => { counts[p.sport] = (counts[p.sport] || 0) + 1; });
    return Object.entries(counts).map(([name, value]) => ({ name, value }));
  }, [players]);

  const topTeamsByWins = useMemo(() => {
    return [...teams].sort((a, b) => b.wins - a.wins).slice(0, 6).map(t => ({
      name: t.name,
      wins: t.wins,
      sport: t.sport,
    }));
  }, [teams]);

  const playerStatusData = useMemo(() => {
    const counts: Record<string, number> = {};
    players.forEach(p => { counts[p.status] = (counts[p.status] || 0) + 1; });
    return Object.entries(counts).map(([name, value]) => ({ name, value }));
  }, [players]);

  const sportPerformance = useMemo(() => {
    const sports = ['Cricket', 'Football', 'Volleyball', 'Basketball', 'Badminton'];
    return sports.map(sport => {
      const sportTeams = teams.filter(t => t.sport === sport);
      const sportPlayers = players.filter(p => p.sport === sport);
      const sportMatches = matches.filter(m => m.sport === sport);
      const avgRating = sportPlayers.length > 0 ? Math.round(sportPlayers.reduce((s, p) => s + p.rating, 0) / sportPlayers.length) : 0;
      const totalWins = sportTeams.reduce((s, t) => s + t.wins, 0);
      return { sport, teams: sportTeams.length * 10, players: sportPlayers.length * 5, matches: sportMatches.length * 10, avgRating, wins: totalWins };
    }).filter(d => d.teams > 0);
  }, [teams, players, matches]);

  return (
    <div className="space-y-6 max-w-[1400px]">
      <div>
        <h1 className="page-title">Analytics</h1>
        <p className="text-sm text-muted-foreground mt-1">Insights and performance analytics across all sports</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="card-base p-5">
          <h3 className="section-title mb-4">Top Teams by Wins</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={topTeamsByWins} margin={{ top: 5, right: 5, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220 18% 90%)" />
                <XAxis dataKey="name" tick={{ fontSize: 10 }} stroke="hsl(220 12% 50%)" />
                <YAxis tick={{ fontSize: 11 }} stroke="hsl(220 12% 50%)" />
                <Tooltip />
                <Bar dataKey="wins" radius={[4, 4, 0, 0]}>
                  {topTeamsByWins.map((entry, i) => (
                    <Cell key={i} fill={SPORT_COLORS[entry.sport as SportType] || COLORS[i]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="card-base p-5">
          <h3 className="section-title mb-4">Players by Sport</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={playersBySport} cx="50%" cy="50%" innerRadius="35%" outerRadius="65%" dataKey="value" nameKey="name" label={({ name }) => name}>
                  {playersBySport.map((entry, i) => (
                    <Cell key={i} fill={SPORT_COLORS[entry.name as SportType] || COLORS[i]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: 11 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="card-base p-5">
          <h3 className="section-title mb-4">Matches by Sport</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={matchesBySport} margin={{ top: 5, right: 5, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220 18% 90%)" />
                <XAxis dataKey="sport" tick={{ fontSize: 11 }} stroke="hsl(220 12% 50%)" />
                <YAxis tick={{ fontSize: 11 }} stroke="hsl(220 12% 50%)" />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Bar dataKey="total" fill="hsl(217 91% 60%)" radius={[4, 4, 0, 0]} name="Total" />
                <Bar dataKey="completed" fill="hsl(142 60% 40%)" radius={[4, 4, 0, 0]} name="Completed" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="card-base p-5">
          <h3 className="section-title mb-4">Player Status Distribution</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={playerStatusData} cx="50%" cy="50%" innerRadius="35%" outerRadius="65%" dataKey="value" nameKey="name" label={({ name, value }) => `${name}: ${value}`}>
                  {playerStatusData.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>

      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="card-base p-5">
        <h3 className="section-title mb-4">Sport Performance Overview</h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart data={sportPerformance}>
              <PolarGrid stroke="hsl(220 18% 90%)" />
              <PolarAngleAxis dataKey="sport" tick={{ fontSize: 11 }} stroke="hsl(220 12% 50%)" />
              <PolarRadiusAxis tick={{ fontSize: 10 }} stroke="hsl(220 12% 50%)" />
              <Radar name="Teams" dataKey="teams" stroke="hsl(142 60% 40%)" fill="hsl(142 60% 40%)" fillOpacity={0.15} />
              <Radar name="Players" dataKey="players" stroke="hsl(217 91% 60%)" fill="hsl(217 91% 60%)" fillOpacity={0.15} />
              <Radar name="Avg Rating" dataKey="avgRating" stroke="hsl(38 92% 50%)" fill="hsl(38 92% 50%)" fillOpacity={0.15} />
              <Legend wrapperStyle={{ fontSize: 11 }} />
              <Tooltip />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </motion.div>
    </div>
  );
}
