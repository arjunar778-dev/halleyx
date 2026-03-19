import { useSports } from '@/context/SportsContext';
import { useState, useMemo } from 'react';
import { Search, Plus, Users, Trophy, MapPin } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { SportType, SPORT_COLORS } from '@/types/sports';
import { motion } from 'framer-motion';

export default function TeamsPage() {
  const { teams, players } = useSports();
  const [search, setSearch] = useState('');
  const [sportFilter, setSportFilter] = useState<string>('all');

  const filtered = useMemo(() => {
    return teams.filter(t => {
      const matchesSearch = t.name.toLowerCase().includes(search.toLowerCase()) || t.coach.toLowerCase().includes(search.toLowerCase());
      const matchesSport = sportFilter === 'all' || t.sport === sportFilter;
      return matchesSearch && matchesSport;
    });
  }, [teams, search, sportFilter]);

  const getPlayerCount = (teamId: string) => players.filter(p => p.teamId === teamId).length;
  const getWinRate = (t: { wins: number; losses: number; draws: number }) => {
    const total = t.wins + t.losses + t.draws;
    return total === 0 ? 0 : Math.round((t.wins / total) * 100);
  };

  return (
    <div className="space-y-6 max-w-[1400px]">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="page-title">Teams</h1>
          <p className="text-sm text-muted-foreground mt-1">Manage all sports teams</p>
        </div>
        <Button className="gap-2"><Plus className="h-4 w-4" /> Add Team</Button>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search teams..." className="pl-9" value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <Select value={sportFilter} onValueChange={setSportFilter}>
          <SelectTrigger className="w-40"><SelectValue placeholder="All Sports" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Sports</SelectItem>
            <SelectItem value="Cricket">Cricket</SelectItem>
            <SelectItem value="Football">Football</SelectItem>
            <SelectItem value="Volleyball">Volleyball</SelectItem>
            <SelectItem value="Basketball">Basketball</SelectItem>
            <SelectItem value="Badminton">Badminton</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((team, i) => (
          <motion.div
            key={team.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="card-base p-5"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-lg flex items-center justify-center text-primary-foreground font-bold text-sm" style={{ backgroundColor: SPORT_COLORS[team.sport as SportType] }}>
                  {team.name.substring(0, 2).toUpperCase()}
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-foreground">{team.name}</h3>
                  <span className="sport-badge text-primary-foreground mt-0.5" style={{ backgroundColor: SPORT_COLORS[team.sport as SportType] + '20', color: SPORT_COLORS[team.sport as SportType] }}>
                    {team.sport}
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Users className="h-3.5 w-3.5" /> <span>{team.coach} (Coach)</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Trophy className="h-3.5 w-3.5" /> <span>Captain: {team.captain}</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="h-3.5 w-3.5" /> <span>{team.homeGround}</span>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-border">
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">{getPlayerCount(team.id)} Players</span>
                <div className="flex gap-3">
                  <span className="text-success font-semibold">{team.wins}W</span>
                  <span className="text-destructive font-semibold">{team.losses}L</span>
                  <span className="text-warning font-semibold">{team.draws}D</span>
                </div>
              </div>
              <div className="mt-2 h-1.5 bg-secondary rounded-full overflow-hidden">
                <div className="h-full bg-primary rounded-full transition-all" style={{ width: `${getWinRate(team)}%` }} />
              </div>
              <p className="text-[10px] text-muted-foreground mt-1">{getWinRate(team)}% win rate</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
