import { useSports } from '@/context/SportsContext';
import { useState, useMemo } from 'react';
import { Search, Plus, Star } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { motion } from 'framer-motion';

export default function PlayersPage() {
  const { players } = useSports();
  const [search, setSearch] = useState('');
  const [sportFilter, setSportFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const filtered = useMemo(() => {
    return players.filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.teamName.toLowerCase().includes(search.toLowerCase());
      const matchesSport = sportFilter === 'all' || p.sport === sportFilter;
      const matchesStatus = statusFilter === 'all' || p.status === statusFilter;
      return matchesSearch && matchesSport && matchesStatus;
    });
  }, [players, search, sportFilter, statusFilter]);

  const statusVariant = (s: string): 'default' | 'secondary' | 'destructive' | 'outline' => {
    switch (s) {
      case 'Active': return 'default';
      case 'Injured': return 'destructive';
      case 'Suspended': return 'outline';
      default: return 'secondary';
    }
  };

  return (
    <div className="space-y-6 max-w-[1400px]">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="page-title">Players</h1>
          <p className="text-sm text-muted-foreground mt-1">Manage player profiles and stats</p>
        </div>
        <Button className="gap-2"><Plus className="h-4 w-4" /> Add Player</Button>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search players..." className="pl-9" value={search} onChange={e => setSearch(e.target.value)} />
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
            <SelectItem value="Active">Active</SelectItem>
            <SelectItem value="Injured">Injured</SelectItem>
            <SelectItem value="Suspended">Suspended</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="card-base overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-12">#</TableHead>
              <TableHead>Player</TableHead>
              <TableHead>Team</TableHead>
              <TableHead>Sport</TableHead>
              <TableHead>Position</TableHead>
              <TableHead className="text-center">Matches</TableHead>
              <TableHead className="text-center">Rating</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map(player => (
              <TableRow key={player.id}>
                <TableCell className="font-bold text-muted-foreground">{player.jerseyNumber}</TableCell>
                <TableCell>
                  <div>
                    <p className="font-medium text-foreground">{player.name}</p>
                    <p className="text-xs text-muted-foreground">{player.nationality} · Age {player.age}</p>
                  </div>
                </TableCell>
                <TableCell className="text-sm">{player.teamName}</TableCell>
                <TableCell className="text-sm">{player.sport}</TableCell>
                <TableCell className="text-sm">{player.position}</TableCell>
                <TableCell className="text-center tabular-nums">{player.matches}</TableCell>
                <TableCell>
                  <div className="flex items-center justify-center gap-1">
                    <Star className="h-3 w-3 text-warning fill-warning" />
                    <span className="text-sm font-semibold tabular-nums">{player.rating}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant={statusVariant(player.status)}>{player.status}</Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </motion.div>
    </div>
  );
}
