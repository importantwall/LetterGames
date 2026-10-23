 export type GameFormat = {
  id: number;
  idAPI: number;
  plan: number;
  hours: number;
  percent_Game: number;
  complete_Game: number;
  rating: number;
  favor: number;
  dateaddgame: string;
  imageUri: string;
  nameGame: string;
  reviewdesc : string;
}

export type UserFormat ={
  imglocal: string;
  nameuser : string
  plan  : number
  favor  : number
  complete_Game   : number
  percent_Game  : number
  reviewdesc : string
}



type ExportGameProps = {
  game: GameFormat | null;
};
 export class statobjs{
 static User: UserFormat | null;
}

 export class ShareGameCache{
 static game: GameFormat | null;
}