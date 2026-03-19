import { useSports } from '@/context/SportsContext';
import { useState, useMemo } from 'react';
import { Search, Plus, Calendar } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { motion } from 'framer-motion';
import { SportType, SPORT_COLORS } from '@/types/sports';

export default function MatchesPage() {
  const { matches } = useSports();
  const [search, setSearch] = useState('');
  const [sportFilter, setSportFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const filtered = useMemo(() => {
    return matches.filter(m => {
      const matchesSearch = m.teamAName.toLowerCase().includes(search.toLowerCase()) || m.teamBName.toLowerCase().includes(search.toLowerCase()) || m.tournament.toLowerCase().includes(search.toLowerCase());
      const matchesSport = sportFilter === 'all' || m.sport === sportFilter;
      const matchesStatus = statusFilter === 'all' || m.status === statusFilter;
      return matchesSearch && matchesSport && matchesStatus;
    });
  }, [matches, search, sportFilter, statusFilter]);

  const statusColor = (s: string): 'default' | 'secondary' | 'destructive' | 'outline' => {
    switch (s) {
      case 'Live': return 'destructive';
      case 'Completed': return 'default';
      case 'Upcoming': return 'secondary';
      default: return 'outline';
    }
  };

  return (
    <div className="space-y-6 max-w-[1400px]">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="page-title">Matches</h1>
          <p className="text-sm text-muted-foreground mt-1">View and manage all scheduled matches</p>
        </div>
        <Button className="gap-2"><Plus className="h-4 w-4" /> Schedule Match</Button>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search matches..." className="pl-9" value={search} onChange={e => setSearch(e.target.value)} />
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
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-36"><SelectValue placeholder="All Status" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="Live">Live</SelectItem>
            <SelectItem value="Upcoming">Upcoming</SelectItem>
            <SelectItem value="Completed">Completed</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((match, i) => (
          <motion.div
            key={match.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="card-base p-5"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <span className="sport-badge" style={{ backgroundColor: SPORT_COLORS[match.sport as SportType] + '20', color: SPORT_COLORS[match.sport as SportType] }}>
                  {match.sport}
                </span>
                <span className="text-xs text-muted-foreground">{match.tournament}</span>
              </div>
              <Badge variant={statusColor(match.status)}>
                {match.status === 'Live' && <span className="mr-1 h-1.5 w-1.5 rounded-full bg-destructive-foreground inline-block animate-pulse" />}
                {match.status}
              </Badge>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex-1 text-center">
                <div className="h-10 w-10 rounded-lg bg-secondary flex items-center justify-center mx-auto font-bold text-xs text-foreground">
                  {match.teamAName.substring(0, 2).toUpperCase()}
                </div>
                <p className="text-sm font-medium text-foreground mt-1">{match.teamAName}</p>
              </div>
              <div className="px-4 text-center">
                <p className="text-2xl font-bold tabular-nums text-foreground font-display">
                  {match.status === 'Upcoming' ? 'VS' : `${match.scoreA} - ${match.scoreB}`}
                </p>
              </div>
              <div className="flex-1 text-center">
                <div className="h-10 w-10 rounded-lg bg-secondary flex items-center justify-center mx-auto font-bold text-xs text-foreground">
                  {match.teamBName.substring(0, 2).toUpperCase()}
                </div>
                <p className="text-sm font-medium text-foreground mt-1">{match.teamBName}</p>
              </div>
            </div>

            <div className="mt-3 pt-3 border-t border-border flex items-center justify-between text-xs text-muted-foreground">
              <div className="flex items-center gap-1.5">
                <Calendar className="h-3 w-3" />
                {new Date(match.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
              </div>
              <span>{match.venue}</span>
            </div>
            {match.manOfMatch && (
              <p className="text-[10px] text-primary font-medium mt-1">⭐ Man of the Match: {match.manOfMatch}</p>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
