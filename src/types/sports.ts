export type SportType = 'Cricket' | 'Football' | 'Volleyball' | 'Basketball' | 'Badminton' | 'Tennis';

export interface Team {
  id: string;
  name: string;
  sport: SportType;
  logo?: string;
  coach: string;
  captain: string;
  homeGround: string;
  founded: string;
  players: string[];
  wins: number;
  losses: number;
  draws: number;
}

export interface Player {
  id: string;
  name: string;
  sport: SportType;
  teamId: string;
  teamName: string;
  position: string;
  age: number;
  nationality: string;
  jerseyNumber: number;
  matches: number;
  goals: number; // or runs/points depending on sport
  assists: number;
  rating: number; // 0-100
  status: 'Active' | 'Injured' | 'Suspended' | 'Retired';
  imageUrl?: string;
}

export interface Match {
  id: string;
  sport: SportType;
  tournament: string;
  teamA: string;
  teamB: string;
  teamAName: string;
  teamBName: string;
  scoreA: number;
  scoreB: number;
  date: string;
  venue: string;
  status: 'Upcoming' | 'Live' | 'Completed' | 'Cancelled';
  manOfMatch?: string;
}

export interface Tournament {
  id: string;
  name: string;
  sport: SportType;
  startDate: string;
  endDate: string;
  venue: string;
  teams: string[];
  status: 'Upcoming' | 'Ongoing' | 'Completed';
  totalMatches: number;
  completedMatches: number;
  winner?: string;
}

export const SPORT_COLORS: Record<SportType, string> = {
  Cricket: '#16a34a',
  Football: '#2563eb',
  Volleyball: '#f59e0b',
  Basketball: '#ea580c',
  Badminton: '#8b5cf6',
  Tennis: '#06b6d4',
};

// ---- SAMPLE DATA ----

export const SAMPLE_TEAMS: Team[] = [
  { id: 'T-001', name: 'Thunder Hawks', sport: 'Cricket', coach: 'Ravi Kumar', captain: 'Virat Singh', homeGround: 'National Stadium', founded: '2018', players: ['P-001', 'P-002', 'P-003'], wins: 24, losses: 8, draws: 3 },
  { id: 'T-002', name: 'Storm Riders', sport: 'Cricket', coach: 'James Anderson', captain: 'Steve Wilson', homeGround: 'Metro Arena', founded: '2019', players: ['P-004', 'P-005'], wins: 18, losses: 12, draws: 5 },
  { id: 'T-003', name: 'Blue Lions', sport: 'Football', coach: 'Marco Silva', captain: 'David Brooks', homeGround: 'City Stadium', founded: '2015', players: ['P-006', 'P-007', 'P-008'], wins: 32, losses: 10, draws: 8 },
  { id: 'T-004', name: 'Red Warriors', sport: 'Football', coach: 'Antonio Rossi', captain: 'Lucas Fernandez', homeGround: 'Olympic Park', founded: '2016', players: ['P-009', 'P-010'], wins: 28, losses: 14, draws: 6 },
  { id: 'T-005', name: 'Sky Spikers', sport: 'Volleyball', coach: 'Kenji Tanaka', captain: 'Yuki Nakamura', homeGround: 'Indoor Arena', founded: '2020', players: ['P-011', 'P-012'], wins: 15, losses: 5, draws: 0 },
  { id: 'T-006', name: 'Net Blazers', sport: 'Volleyball', coach: 'Maria Costa', captain: 'Ana Santos', homeGround: 'Sports Complex', founded: '2021', players: ['P-013', 'P-014'], wins: 12, losses: 8, draws: 0 },
  { id: 'T-007', name: 'Court Kings', sport: 'Basketball', coach: 'Mike Johnson', captain: 'LeBron Carter', homeGround: 'Downtown Court', founded: '2017', players: ['P-015', 'P-016'], wins: 35, losses: 9, draws: 0 },
  { id: 'T-008', name: 'Shuttle Stars', sport: 'Badminton', coach: 'Lin Wei', captain: 'Chen Zhang', homeGround: 'Badminton Hall', founded: '2019', players: ['P-017', 'P-018'], wins: 22, losses: 6, draws: 0 },
];

export const SAMPLE_PLAYERS: Player[] = [
  { id: 'P-001', name: 'Virat Singh', sport: 'Cricket', teamId: 'T-001', teamName: 'Thunder Hawks', position: 'Batsman', age: 28, nationality: 'India', jerseyNumber: 18, matches: 85, goals: 3200, assists: 15, rating: 92, status: 'Active' },
  { id: 'P-002', name: 'Jasprit Malhotra', sport: 'Cricket', teamId: 'T-001', teamName: 'Thunder Hawks', position: 'Bowler', age: 26, nationality: 'India', jerseyNumber: 9, matches: 60, goals: 450, assists: 120, rating: 88, status: 'Active' },
  { id: 'P-003', name: 'Rohit Kapoor', sport: 'Cricket', teamId: 'T-001', teamName: 'Thunder Hawks', position: 'All-rounder', age: 30, nationality: 'India', jerseyNumber: 45, matches: 95, goals: 2800, assists: 45, rating: 90, status: 'Active' },
  { id: 'P-004', name: 'Steve Wilson', sport: 'Cricket', teamId: 'T-002', teamName: 'Storm Riders', position: 'Batsman', age: 31, nationality: 'Australia', jerseyNumber: 7, matches: 102, goals: 3500, assists: 20, rating: 91, status: 'Active' },
  { id: 'P-005', name: 'Pat Robertson', sport: 'Cricket', teamId: 'T-002', teamName: 'Storm Riders', position: 'Bowler', age: 27, nationality: 'Australia', jerseyNumber: 11, matches: 55, goals: 200, assists: 140, rating: 85, status: 'Injured' },
  { id: 'P-006', name: 'David Brooks', sport: 'Football', teamId: 'T-003', teamName: 'Blue Lions', position: 'Forward', age: 25, nationality: 'England', jerseyNumber: 10, matches: 120, goals: 45, assists: 30, rating: 89, status: 'Active' },
  { id: 'P-007', name: 'James Walker', sport: 'Football', teamId: 'T-003', teamName: 'Blue Lions', position: 'Midfielder', age: 27, nationality: 'England', jerseyNumber: 8, matches: 110, goals: 18, assists: 52, rating: 86, status: 'Active' },
  { id: 'P-008', name: 'Tom Henderson', sport: 'Football', teamId: 'T-003', teamName: 'Blue Lions', position: 'Goalkeeper', age: 29, nationality: 'England', jerseyNumber: 1, matches: 130, goals: 0, assists: 2, rating: 84, status: 'Active' },
  { id: 'P-009', name: 'Lucas Fernandez', sport: 'Football', teamId: 'T-004', teamName: 'Red Warriors', position: 'Forward', age: 24, nationality: 'Spain', jerseyNumber: 9, matches: 95, goals: 38, assists: 22, rating: 87, status: 'Active' },
  { id: 'P-010', name: 'Carlos Mendes', sport: 'Football', teamId: 'T-004', teamName: 'Red Warriors', position: 'Defender', age: 28, nationality: 'Brazil', jerseyNumber: 4, matches: 105, goals: 5, assists: 8, rating: 83, status: 'Active' },
  { id: 'P-011', name: 'Yuki Nakamura', sport: 'Volleyball', teamId: 'T-005', teamName: 'Sky Spikers', position: 'Setter', age: 23, nationality: 'Japan', jerseyNumber: 3, matches: 40, goals: 120, assists: 280, rating: 88, status: 'Active' },
  { id: 'P-012', name: 'Takashi Ito', sport: 'Volleyball', teamId: 'T-005', teamName: 'Sky Spikers', position: 'Spiker', age: 25, nationality: 'Japan', jerseyNumber: 7, matches: 38, goals: 310, assists: 45, rating: 85, status: 'Active' },
  { id: 'P-013', name: 'Ana Santos', sport: 'Volleyball', teamId: 'T-006', teamName: 'Net Blazers', position: 'Libero', age: 22, nationality: 'Brazil', jerseyNumber: 5, matches: 30, goals: 20, assists: 180, rating: 82, status: 'Active' },
  { id: 'P-014', name: 'Sofia Rivera', sport: 'Volleyball', teamId: 'T-006', teamName: 'Net Blazers', position: 'Blocker', age: 26, nationality: 'Argentina', jerseyNumber: 12, matches: 28, goals: 95, assists: 30, rating: 80, status: 'Injured' },
  { id: 'P-015', name: 'LeBron Carter', sport: 'Basketball', teamId: 'T-007', teamName: 'Court Kings', position: 'Small Forward', age: 26, nationality: 'USA', jerseyNumber: 23, matches: 80, goals: 1850, assists: 420, rating: 94, status: 'Active' },
  { id: 'P-016', name: 'Marcus Thompson', sport: 'Basketball', teamId: 'T-007', teamName: 'Court Kings', position: 'Point Guard', age: 24, nationality: 'USA', jerseyNumber: 11, matches: 75, goals: 1200, assists: 580, rating: 88, status: 'Active' },
  { id: 'P-017', name: 'Chen Zhang', sport: 'Badminton', teamId: 'T-008', teamName: 'Shuttle Stars', position: 'Singles', age: 22, nationality: 'China', jerseyNumber: 1, matches: 50, goals: 42, assists: 0, rating: 90, status: 'Active' },
  { id: 'P-018', name: 'Liu Wei', sport: 'Badminton', teamId: 'T-008', teamName: 'Shuttle Stars', position: 'Doubles', age: 24, nationality: 'China', jerseyNumber: 2, matches: 45, goals: 35, assists: 0, rating: 86, status: 'Active' },
];

export const SAMPLE_MATCHES: Match[] = [
  { id: 'M-001', sport: 'Cricket', tournament: 'Premier League', teamA: 'T-001', teamB: 'T-002', teamAName: 'Thunder Hawks', teamBName: 'Storm Riders', scoreA: 285, scoreB: 270, date: '2026-03-16T10:00:00Z', venue: 'National Stadium', status: 'Live', manOfMatch: 'Virat Singh' },
  { id: 'M-002', sport: 'Football', tournament: 'City Cup', teamA: 'T-003', teamB: 'T-004', teamAName: 'Blue Lions', teamBName: 'Red Warriors', scoreA: 2, scoreB: 1, date: '2026-03-15T18:00:00Z', venue: 'City Stadium', status: 'Completed', manOfMatch: 'David Brooks' },
  { id: 'M-003', sport: 'Volleyball', tournament: 'National Championship', teamA: 'T-005', teamB: 'T-006', teamAName: 'Sky Spikers', teamBName: 'Net Blazers', scoreA: 0, scoreB: 0, date: '2026-03-18T15:00:00Z', venue: 'Indoor Arena', status: 'Upcoming' },
  { id: 'M-004', sport: 'Football', tournament: 'City Cup', teamA: 'T-004', teamB: 'T-003', teamAName: 'Red Warriors', teamBName: 'Blue Lions', scoreA: 3, scoreB: 3, date: '2026-03-12T17:00:00Z', venue: 'Olympic Park', status: 'Completed' },
  { id: 'M-005', sport: 'Cricket', tournament: 'Premier League', teamA: 'T-002', teamB: 'T-001', teamAName: 'Storm Riders', teamBName: 'Thunder Hawks', scoreA: 245, scoreB: 248, date: '2026-03-10T10:00:00Z', venue: 'Metro Arena', status: 'Completed', manOfMatch: 'Rohit Kapoor' },
  { id: 'M-006', sport: 'Basketball', tournament: 'Pro League', teamA: 'T-007', teamB: 'T-007', teamAName: 'Court Kings', teamBName: 'City Ballers', scoreA: 0, scoreB: 0, date: '2026-03-20T19:00:00Z', venue: 'Downtown Court', status: 'Upcoming' },
  { id: 'M-007', sport: 'Cricket', tournament: 'Premier League', teamA: 'T-001', teamB: 'T-002', teamAName: 'Thunder Hawks', teamBName: 'Storm Riders', scoreA: 0, scoreB: 0, date: '2026-03-22T10:00:00Z', venue: 'National Stadium', status: 'Upcoming' },
  { id: 'M-008', sport: 'Football', tournament: 'City Cup', teamA: 'T-003', teamB: 'T-004', teamAName: 'Blue Lions', teamBName: 'Red Warriors', scoreA: 0, scoreB: 0, date: '2026-03-25T18:00:00Z', venue: 'City Stadium', status: 'Upcoming' },
  { id: 'M-009', sport: 'Volleyball', tournament: 'National Championship', teamA: 'T-006', teamB: 'T-005', teamAName: 'Net Blazers', teamBName: 'Sky Spikers', scoreA: 2, scoreB: 3, date: '2026-03-08T16:00:00Z', venue: 'Sports Complex', status: 'Completed' },
  { id: 'M-010', sport: 'Badminton', tournament: 'Open Series', teamA: 'T-008', teamB: 'T-008', teamAName: 'Shuttle Stars', teamBName: 'Racket Riders', scoreA: 21, scoreB: 18, date: '2026-03-14T14:00:00Z', venue: 'Badminton Hall', status: 'Completed' },
];

export const SAMPLE_TOURNAMENTS: Tournament[] = [
  { id: 'TN-001', name: 'Premier Cricket League', sport: 'Cricket', startDate: '2026-02-01', endDate: '2026-05-30', venue: 'Multiple Venues', teams: ['T-001', 'T-002'], status: 'Ongoing', totalMatches: 20, completedMatches: 8 },
  { id: 'TN-002', name: 'City Football Cup', sport: 'Football', startDate: '2026-03-01', endDate: '2026-04-15', venue: 'City Stadium', teams: ['T-003', 'T-004'], status: 'Ongoing', totalMatches: 10, completedMatches: 4 },
  { id: 'TN-003', name: 'National Volleyball Championship', sport: 'Volleyball', startDate: '2026-03-05', endDate: '2026-03-25', venue: 'Indoor Arena', teams: ['T-005', 'T-006'], status: 'Ongoing', totalMatches: 6, completedMatches: 2 },
  { id: 'TN-004', name: 'Pro Basketball League', sport: 'Basketball', startDate: '2026-03-15', endDate: '2026-06-01', venue: 'Downtown Court', teams: ['T-007'], status: 'Upcoming', totalMatches: 15, completedMatches: 0 },
  { id: 'TN-005', name: 'Badminton Open Series', sport: 'Badminton', startDate: '2026-03-10', endDate: '2026-03-20', venue: 'Badminton Hall', teams: ['T-008'], status: 'Ongoing', totalMatches: 8, completedMatches: 3 },
];
