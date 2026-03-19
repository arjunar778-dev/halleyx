import React, { createContext, useContext, useState, useCallback } from 'react';
import { Team, Player, Match, Tournament, SAMPLE_TEAMS, SAMPLE_PLAYERS, SAMPLE_MATCHES, SAMPLE_TOURNAMENTS } from '@/types/sports';

interface SportsContextType {
  teams: Team[];
  addTeam: (t: Team) => void;
  updateTeam: (t: Team) => void;
  deleteTeam: (id: string) => void;
  players: Player[];
  addPlayer: (p: Player) => void;
  updatePlayer: (p: Player) => void;
  deletePlayer: (id: string) => void;
  matches: Match[];
  addMatch: (m: Match) => void;
  updateMatch: (m: Match) => void;
  deleteMatch: (id: string) => void;
  tournaments: Tournament[];
  addTournament: (t: Tournament) => void;
  updateTournament: (t: Tournament) => void;
  deleteTournament: (id: string) => void;
}

const SportsContext = createContext<SportsContextType | null>(null);

export function SportsProvider({ children }: { children: React.ReactNode }) {
  const [teams, setTeams] = useState<Team[]>(SAMPLE_TEAMS);
  const [players, setPlayers] = useState<Player[]>(SAMPLE_PLAYERS);
  const [matches, setMatches] = useState<Match[]>(SAMPLE_MATCHES);
  const [tournaments, setTournaments] = useState<Tournament[]>(SAMPLE_TOURNAMENTS);

  const addTeam = useCallback((t: Team) => setTeams(prev => [...prev, t]), []);
  const updateTeam = useCallback((t: Team) => setTeams(prev => prev.map(x => x.id === t.id ? t : x)), []);
  const deleteTeam = useCallback((id: string) => setTeams(prev => prev.filter(x => x.id !== id)), []);
  const addPlayer = useCallback((p: Player) => setPlayers(prev => [...prev, p]), []);
  const updatePlayer = useCallback((p: Player) => setPlayers(prev => prev.map(x => x.id === p.id ? p : x)), []);
  const deletePlayer = useCallback((id: string) => setPlayers(prev => prev.filter(x => x.id !== id)), []);
  const addMatch = useCallback((m: Match) => setMatches(prev => [...prev, m]), []);
  const updateMatch = useCallback((m: Match) => setMatches(prev => prev.map(x => x.id === m.id ? m : x)), []);
  const deleteMatch = useCallback((id: string) => setMatches(prev => prev.filter(x => x.id !== id)), []);
  const addTournament = useCallback((t: Tournament) => setTournaments(prev => [...prev, t]), []);
  const updateTournament = useCallback((t: Tournament) => setTournaments(prev => prev.map(x => x.id === t.id ? t : x)), []);
  const deleteTournament = useCallback((id: string) => setTournaments(prev => prev.filter(x => x.id !== id)), []);

  return (
    <SportsContext.Provider value={{
      teams, addTeam, updateTeam, deleteTeam,
      players, addPlayer, updatePlayer, deletePlayer,
      matches, addMatch, updateMatch, deleteMatch,
      tournaments, addTournament, updateTournament, deleteTournament,
    }}>
      {children}
    </SportsContext.Provider>
  );
}

export function useSports() {
  const ctx = useContext(SportsContext);
  if (!ctx) throw new Error('useSports must be inside SportsProvider');
  return ctx;
}
