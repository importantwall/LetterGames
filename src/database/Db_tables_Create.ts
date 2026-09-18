import * as SQLite from "expo-sqlite"



export async function IniDB(){
const db = await SQLite.openDatabaseAsync("lettergames.db");
await db.execAsync(`
  CREATE TABLE IF NOT EXISTS Reg_Games (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    idAPI INTEGER NOT NULL,
    plan INTEGER NOT NULL,
    hours REAL DEFAULT 0,
    percent_Game INTEGER DEFAULT 0,
    favor INTEGER NOT NULL,
    complete_Game INTEGER DEFAULT 0,
    rating REAL DEFAULT 0,
    dateaddgame TEXT NOT NULL,
    imageUri TEXT NOT NULL
  );
`
);
return db;
}
