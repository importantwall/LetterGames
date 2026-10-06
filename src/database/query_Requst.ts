import { Float } from "react-native/Libraries/Types/CodegenTypes";
import { IniDB } from "./Db_tables_Create";
import * as SQLite from "expo-sqlite"
import { SteamGame } from "@/api/SteamApi";
import { Alert } from "react-native";
import { GameFormat } from "@/class/GameClass";



let db: SQLite.SQLiteDatabase | null = null;
export class query_request{


static async getDB() {
 
    if(db){return db;}



         db = await IniDB();
        return db;
    }


static async CheckGame( idAPI : number) : Promise<boolean>
{
  if(db)
  {
    const game = await db.getFirstAsync(
  `SELECT id FROM Reg_Games WHERE idAPI = ?`,
  [idAPI]
);
if(game)
{
return true;
}
return false;
  }
  return false
}

static async SaveGame(
  idAPI: number,
  plan: number,
  hours: number,
  percent_Game: number,
  complete_Game: number,
  rating: number,
  dateaddgame: string,
  imageURI: string,
  favor: number,
  nameGame: string
) {
    
   console.log("Id do Game:" + idAPI)
   console.log("Plantinado :" + plan)
   console.log("Horas de Game :" + hours)
   console.log("Porcetagem do Game" + percent_Game)
   console.log( "Completou o Game " + complete_Game)
   console.log( "Nota para Game : " + rating)
   console.log("Data de Adição" + dateaddgame)
   console.log( "URL da Imagem" + imageURI)
   console.log( "Game Favorito" + favor)


if(db){
let game = await this.CheckGame(idAPI)
if(idAPI > -1)
{
game = false;
}



if (game == false) {
  Alert.alert("Jogo Atualizado")

await db.runAsync(
  `UPDATE Reg_Games
  SET plan = ?,hours = ?, percent_Game = ?, favor = ?,complete_Game = ?, rating = ?
  WHERE idAPI = ?`,
  [plan,hours,percent_Game,favor,complete_Game,rating,idAPI]
)


  return;
   }

  await db.runAsync(
    `
    INSERT INTO Reg_Games
    (
      idAPI,
      plan,
      hours,
      percent_Game,
      favor,
      complete_Game,
      rating,
      dateaddgame,
      imageUri,
      nameGame
    )
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    
    idAPI,
    plan,
    hours,
    percent_Game,
    favor,
    complete_Game,
    rating,
    dateaddgame,
    imageURI,
    nameGame
  );
  }
}

static async GetGamesdebug() {
console.log("BuscarGames")
if (db){ 
  console.log("BuscarGames")
  const games = await db.getAllAsync(
    `SELECT * FROM Reg_Games`
  );
   console.log(games);
  return games;
  }
}

static async GetGames() {
console.log("BuscarGames")
if (db){ 
  console.log("BuscarGames")
  const games = await db.getAllAsync<SteamGame>(
    `SELECT * FROM Reg_Games`
  );
   console.log(games);
  return games;
  }
}

static async UpdateStatus(percent_Game : number, plan: number, complete_Game: number,id: number, favor: number) {
console.log("BuscarGames")
if (db){ 
  console.log("BuscarGames")
  const games = await db.getAllAsync<SteamGame>(
    `UPDATE Reg_Profil
     SET plan = plan + ?,percent = percent + ?,complete = complete + ?, favor = favor + ?
     WHERE id = ?`,
    [id]
  );
   console.log(games);
  return games;
  }
}


static async GetGamesDb(): Promise<GameFormat[] | null> {
console.log("BuscarGames")
if (db){ 
  console.log("BuscarGames")
  const games = await db.getAllAsync<GameFormat>(
    `SELECT * FROM Reg_Games`
  );
   console.log(games);
  return games;
  }
  return null
}











static async GetGamesID( id : number): Promise<GameFormat | null> {
console.log("BuscarGames")
if (db){ 
  console.log("BuscarGames")
  const games = await db.getAllAsync<GameFormat>(
    `SELECT * FROM Reg_Games WHERE idAPI = ?`,
    [id]
  );
   console.log(games);
  return games[0];
  }
console.log("Nulo")
  return null;
}

static async GetGamesIDCustom( id : number): Promise<GameFormat | null> {
console.log("BuscarGames")
if (db){ 
  console.log("BuscarGames")
  const games = await db.getAllAsync<GameFormat>(
    `SELECT * FROM Reg_Games WHERE id = ?`,
    [id]
  );
   console.log(games);
  return games[0];
  }
console.log("Nulo")
  return null;
}

static async Deletegame(idAPI: number) {
 console.log("LimparGames")
if (db){
  console.log("LimparGames")
  const games = await db.runAsync(
    `DELETE FROM Reg_Games WHERE idAPI = ?`,
    [idAPI]
  );
   console.log(games);
  return games;
  }
}
//passar obj inteiro para ajustar os Status
static async DeletegameCustom(id: number) {
 console.log("LimparGames")
if (db){
  console.log("LimparGames")
  const games = await db.runAsync(
    `DELETE FROM Reg_Games WHERE id = ?`,
    [id]
  );
   console.log(games);
  return games;
  }
}
}






