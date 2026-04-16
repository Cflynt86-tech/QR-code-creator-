export type Position =
  | 'Pitcher'
  | 'Catcher'
  | 'First Base'
  | 'Second Base'
  | 'Third Base'
  | 'Shortstop'
  | 'Left Field'
  | 'Center Field'
  | 'Right Field'
  | 'Designated Hitter'
  | 'Coach';

export interface StatEntry {
  id: string;
  playerId: string;
  gameDate: string;
  position: Position;
  hits: number;
  runs: number;
  rbis: number;
  inningsPlayed: number;
  notes?: string;
}

export interface Player {
  id: string;
  firstName: string;
  lastName: string;
  uniformNumber: string;
  primaryPosition: Position;
  sport: 'Baseball' | 'Softball';
  createdAt: string;
}

export interface Coach {
  id: string;
  name: string;
  role: string;
  notes?: string;
  createdAt: string;
}

export interface Season {
  id: string;
  year: number;
  sport: 'Baseball' | 'Softball';
  wins: number;
  losses: number;
  ties: number;
  notes?: string;
  createdAt: string;
}
