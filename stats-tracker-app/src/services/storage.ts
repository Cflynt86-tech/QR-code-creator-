import * as SQLite from 'expo-sqlite';
import { Player, Season, Coach } from '../models/types';

const db = SQLite.openDatabase('stats-tracker.db');

function executeSqlAsync(sql: string, params: any[] = []): Promise<SQLite.SQLResultSet> {
  return new Promise((resolve, reject) => {
    db.transaction(
      (tx) => {
        tx.executeSql(
          sql,
          params,
          (_tx, result) => resolve(result),
          (_tx, error) => {
            reject(error);
            return false;
          }
        );
      },
      (error) => reject(error)
    );
  });
}

export async function initializeDatabase() {
  await executeSqlAsync(
    `CREATE TABLE IF NOT EXISTS players (
      id TEXT PRIMARY KEY,
      firstName TEXT,
      lastName TEXT,
      uniformNumber TEXT,
      primaryPosition TEXT,
      sport TEXT,
      createdAt TEXT
    );`
  );

  await executeSqlAsync(
    `CREATE TABLE IF NOT EXISTS coaches (
      id TEXT PRIMARY KEY,
      name TEXT,
      role TEXT,
      notes TEXT,
      createdAt TEXT
    );`
  );

  await executeSqlAsync(
    `CREATE TABLE IF NOT EXISTS seasons (
      id TEXT PRIMARY KEY,
      year INTEGER,
      sport TEXT,
      wins INTEGER,
      losses INTEGER,
      ties INTEGER,
      notes TEXT,
      createdAt TEXT
    );`
  );
}

export async function getPlayers(): Promise<Player[]> {
  const result = await executeSqlAsync('SELECT * FROM players ORDER BY lastName, firstName;');
  return result.rows._array as Player[];
}

export async function getPlayerById(id: string): Promise<Player | null> {
  const result = await executeSqlAsync('SELECT * FROM players WHERE id = ?;', [id]);
  return (result.rows._array as Player[])[0] ?? null;
}

export async function addPlayer(player: Player) {
  await executeSqlAsync(
    'INSERT INTO players (id, firstName, lastName, uniformNumber, primaryPosition, sport, createdAt) VALUES (?, ?, ?, ?, ?, ?, ?);',
    [player.id, player.firstName, player.lastName, player.uniformNumber, player.primaryPosition, player.sport, player.createdAt]
  );
}

export async function getCoaches(): Promise<Coach[]> {
  const result = await executeSqlAsync('SELECT * FROM coaches ORDER BY name;');
  return result.rows._array as Coach[];
}

export async function getSeasons(): Promise<Season[]> {
  const result = await executeSqlAsync('SELECT * FROM seasons ORDER BY year DESC;');
  return result.rows._array as Season[];
}

export async function addSeason(season: Season) {
  await executeSqlAsync(
    'INSERT INTO seasons (id, year, sport, wins, losses, ties, notes, createdAt) VALUES (?, ?, ?, ?, ?, ?, ?, ?);',
    [season.id, season.year, season.sport, season.wins, season.losses, season.ties, season.notes ?? '', season.createdAt]
  );
}

export async function addCoach(coach: Coach) {
  await executeSqlAsync(
    'INSERT INTO coaches (id, name, role, notes, createdAt) VALUES (?, ?, ?, ?, ?);',
    [coach.id, coach.name, coach.role, coach.notes ?? '', coach.createdAt]
  );
}
