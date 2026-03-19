import { useSports } from '@/context/SportsContext';
import { useState, useMemo } from 'react';
import { Search, Plus, Calendar, MapPin } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { motion } from 'framer-motion';
import { SportType, SPORT_COLORS } from '@/types/sports';

export default function TournamentsPage() {
  const { tournaments, teams } = useSports();
  const [search, setSearch] = useState('');
  const [sportFilter, setSportFilter] = useState<string>('all');

  const filtered = useMemo(() => {
    return tournaments.filter(t => {
      const matchesSearch = t.name.toLowerCase().includes(search.toLowerCase());
      const matchesSport = sportFilter === 'all' || t.sport === sportFilter;
      return matchesSearch && matchesSport;
    });
  }, [tournaments, search, sportFilter]);

  const statusVariant = (s: string): 'default' | 'secondary' | 'destructive' | 'outline' => {
    switch (s) {
      case 'Ongoing': return 'default';
      case 'Upcoming': return 'secondary';
      case 'Completed': return 'outline';
      default: return 'secondary';
    }
  };

  return (
    <div className="space-y-6 max-w-[1400px]">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="page-title">Tournaments</h1>
          <p className="text-sm text-muted-foreground mt-1">Manage tournaments and competitions</p>
        </div>
        <Button className="gap-2"><Plus className="h-4 w-4" /> Create Tournament</Button>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search tournaments..." className="pl-9" value={search} onChange={e => setSearch(e.target.value)} />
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
        {filtered.map((tournament, i) => {
          const progress = tournament.totalMatches > 0 ? Math.round((tournament.completedMatches / tournament.totalMatches) * 100) : 0;
          const participatingTeams = teams.filter(t => tournament.teams.includes(t.id));

          return (
            <motion.div
              key={tournament.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="card-base p-5"
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <span className="sport-badge mb-1" style={{ backgroundColor: SPORT_COLORS[tournament.sport as SportType] + '20', color: SPORT_COLORS[tournament.sport as SportType] }}>
                    {tournament.sport}
                  </span>
                  <h3 className="text-sm font-semibold text-foreground mt-1">{tournament.name}</h3>
                </div>
                <Badge variant={statusVariant(tournament.status)}>{tournament.status}</Badge>
              </div>

              <div className="space-y-2 text-xs text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Calendar className="h-3.5 w-3.5" />
                  <span>{new Date(tournament.startDate).toLocaleDateString()} – {new Date(tournament.endDate).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-3.5 w-3.5" />
                  <span>{tournament.venue}</span>
                </div>
              </div>

              <div className="mt-3">
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="text-muted-foreground">Matches: {tournament.completedMatches}/{tournament.totalMatches}</span>
                  <span className="font-semibold text-foreground">{progress}%</span>
                </div>
                <Progress value={progress} className="h-1.5" />
              </div>

              <div className="mt-3 pt-3 border-t border-border">
                <p className="text-[10px] text-muted-foreground mb-1.5 font-medium">Teams</p>
                <div className="flex gap-1.5 flex-wrap">
                  {participatingTeams.map(t => (
                    <span key={t.id} className="px-2 py-0.5 bg-secondary rounded-md text-[10px] font-medium text-foreground">{t.name}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
