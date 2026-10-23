import { Float } from "react-native/Libraries/Types/CodegenTypes";
import { IniDB } from "./Db_tables_Create";
import * as SQLite from "expo-sqlite"
import { SteamGame } from "@/api/SteamApi";
import { Alert } from "react-native";
import { GameFormat, UserFormat } from "@/class/GameClass";
import { statobjs } from "@/class/GameClass";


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

static async CheckGameCustom( idAPI : number) : Promise<boolean>
{
  if(db)
  {
    const game = await db.getFirstAsync(
  `SELECT id FROM Reg_Games WHERE id = ?`,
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
  nameGame: string, 
  idcustom: number,
  reviewdesc: string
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



   console.log( "IDCustom" + idcustom)


if(db){
let game = await this.CheckGame(idAPI)
if(idAPI <= -1)
{

} 
//Ajustar Adição de status


if (game == true) {
  Alert.alert("Jogo Atualizado")
  const game : GameFormat | null  = await this.GetGamesID(idAPI)
  console.log("Pegou o GAME!!!")
  if(game)
    {

    await this.UpdateStatusUpdate(percent_Game === 100 ? 1 : 0,plan,complete_Game,favor,game)
    } 



await db.runAsync(
  `UPDATE Reg_Games
  SET plan = ?,hours = ?, percent_Game = ?, favor = ?,complete_Game = ?, rating = ?, reviewdesc = ?
  WHERE idAPI = ?`,
  [plan,hours,percent_Game,favor,complete_Game,rating,reviewdesc,idAPI]
)
Alert.alert("Jogo Alterado")

  return;
   }

    if(statobjs.User)
 {
if(percent_Game == 100)
{
 
  
 await query_request.UpdateStatus(1,plan,complete_Game,favor)
  

}else{
 await query_request.UpdateStatus(0,plan,complete_Game,favor)
}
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
      nameGame,
      reviewdesc
    )
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    
    idAPI,
    plan,
    hours,
    percent_Game,
    favor,
    complete_Game,
    rating,
    dateaddgame,
    imageURI,
    nameGame,
    reviewdesc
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



static async UpdateUser(UserName : string) {
if (db){ 
  await db.runAsync(
   `UPDATE Reg_User
  SET nameuser = ?`,
  [UserName]
  );
if (statobjs.User) {
    statobjs.User.nameuser = String(UserName);
}
  }
}


static async UpdateUserImg(img : string) {
if (db){ 
  await db.runAsync(
   `UPDATE Reg_User
  SET imglocal = ?`,
  [img]
  );
if (statobjs.User) {
    statobjs.User.imglocal = String(img);
}
  }
}









static async DeleteAllGames() {
console.log("BuscarGames")
if (db){ 
  console.log("BuscarGames")
  const games = await db.execAsync(
    `DELETE FROM Reg_Games`
  );
  return games;
  }
}

static async UpdateStatus(
  percent_Game: number,
  plan: number,
  complete_Game: number,
  favor: number
) {
  if (!db) return;

  await db.runAsync(
    `UPDATE Reg_User
     SET plan = plan + ?,
         percent_Game = percent_Game + ?,
         complete_Game = complete_Game + ?,
         favor = favor + ?`,
    [plan, percent_Game, complete_Game, favor]
  );

  if (statobjs.User) {
    statobjs.User.plan += plan;
    statobjs.User.percent_Game += percent_Game;
    statobjs.User.complete_Game += complete_Game;
    statobjs.User.favor += favor;
  }
}


static async UpdateStatusDel(
  percent_Game: number,
  plan: number,
  complete_Game: number,
  favor: number
) {
  if (!db) return;

  await db.runAsync(
    `UPDATE Reg_User
     SET plan = plan - ?,
         percent_Game = percent_Game - ?,
         complete_Game = complete_Game - ?,
         favor = favor - ?`,
    [plan, percent_Game, complete_Game, favor]
  );

  if (statobjs.User) {
    statobjs.User.plan -= plan;
    statobjs.User.percent_Game -= percent_Game;
    statobjs.User.complete_Game -= complete_Game;
    statobjs.User.favor -= favor;
  }
}



static async UpdateStatusReset(
) {
  if (!db) return;

  await db.runAsync(
    `UPDATE Reg_User
     SET plan = 0,
         percent_Game = 0,
         complete_Game = 0,
         favor =  0`
  );

  if (statobjs.User) {
    statobjs.User.plan = 0;
    statobjs.User.percent_Game = 0;
    statobjs.User.complete_Game = 0;
    statobjs.User.favor = 0;
  }
}


static async UpdateStatusUpdate(
  percent_Game: number,
  plan: number,
  complete_Game: number,
  favor: number,
  game: GameFormat
) {
  if (!db) return;

 const diffPercent =
  (percent_Game === 1 ? 1 : 0) -
  (game.percent_Game === 100 ? 1 : 0);
  const diffPlan = plan - game.plan;
  const diffComplete = complete_Game - game.complete_Game;
  const diffFavor = favor - game.favor;

  await db.runAsync(
    `UPDATE Reg_User
     SET plan = MAX(-1, plan + ?),
         percent_Game = MAX(-1, percent_Game + ?),
         complete_Game = MAX(-1, complete_Game + ?),
         favor = MAX(-1, favor + ?)`,
    [diffPlan, diffPercent, diffComplete, diffFavor]
  );

  if (statobjs.User) {
    const changes = {
      plan: diffPlan,
      percent_Game: diffPercent,
      complete_Game: diffComplete,
      favor: diffFavor,
    };

    for (const key of Object.keys(changes) as (keyof typeof changes)[]) {
      const diff = changes[key];

      if (diff !== 0) {
        statobjs.User[key] = Math.max(-1, statobjs.User[key] + diff);
      }
    }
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



static async UserCheck(): Promise<number> {
  if (!db) return 0;

  const result = await db.getFirstAsync<{ existe: number }>(
    `SELECT EXISTS (SELECT 1 FROM Reg_User) AS existe`
  );

  console.log(result?.existe ?? 0)
  return result?.existe ?? 0;
}
  






static async SaveUser(
  imageURI: string,
  nameGame: string
) {
  if (db) {
    await db.runAsync(
      `INSERT INTO Reg_User (
        imglocal,
        nameuser
      )
      VALUES (?, ?)`,
      imageURI,
      nameGame
    );
  }
}


static async GetUser(): Promise<UserFormat | null> {
console.log("BuscarGames")
if (db){ 
  console.log("BuscarGames")
  const User = await db.getFirstAsync<UserFormat>(
    `SELECT * FROM Reg_User`
  );
   console.log(User);
  return User;
  }
console.log("Nulo")
  return null;
}
  

}






