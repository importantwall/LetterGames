import { Try } from "expo-router/build/views/Try";
import * as SQLite from "expo-sqlite"


let db: SQLite.SQLiteDatabase | null = null;
export async function IniDB(){
  try {
    
  //TODO -> Criar outra Tabela de Usuario com name e Imagem de perfil e total de jogos favoritos, e 100% em jogos e platinas e verificados | adicionar a descrição
db = await SQLite.openDatabaseAsync("lettergames.db");
console.log("Banco aberto");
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
    imageUri TEXT NOT NULL, 
    nameGame TEXT NOT NULL,
    reviewdesc TEXT
  );
    CREATE TABLE IF NOT EXISTS Reg_User (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nameuser TEXT NOT NULL,
    imglocal TEXT NOT NULL,
    plan INTEGER DEFAULT 0,
    percent_Game INTEGER DEFAULT 0,
    favor  INTEGER DEFAULT 0,
    complete_Game INTEGER DEFAULT 0
  );
`

);
console.log("Tabelas criada");

return db;
} catch (error) {
    console.log(error)
    return db;
  }
}
