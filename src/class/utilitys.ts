import { monthname } from "@/enums/enums";
import * as ImagePicker from "expo-image-picker";
import { Asset } from "expo-asset";
import { query_request } from "@/database/query_Requst";
import { GameFormat, UserFormat } from "./GameClass";

export const nullimage = Asset.fromModule(
  require("../assets/None.png")
  ).uri
export const nullimagePath = "../assets/None.png"



export function GetCurrectmonthName(){
     const date = new Date();
   const currectdate =  String(date.getDate()) + " " + String(monthname[date.getMonth()]) + " " +  String(date.getFullYear());
   return currectdate;
}

export function StringToDate(dateString: string): Date {
  const [day, month, year] = dateString.split(" ");

  const monthIndex = monthname[month as keyof typeof monthname];

  return new Date(
    Number(year),
    monthIndex,
    Number(day)
  );
}


export function LimitarTexto(texto: string): string {
  return texto
    // Remove caracteres de controle nocivos
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")

    // Remove espaços repetidos
    .replace(/\s+/g, " ")

    // Limita a 250 caracteres
    .slice(0, 250);
}

export function formateHourGame( val :string)
{
    val = val.replace(",", ".");

   
    val = val.replace(/[^0-9.]/g, "");

   
    const firstDot = val.indexOf(".");

    if (firstDot !== -1) {
        val =
            val.substring(0, firstDot + 1) +
            val.substring(firstDot + 1).replace(/\./g, "");
    }

    
    const parts = val.split(".");

    if (parts.length === 2) {
        parts[1] = parts[1].substring(0, 2);
        val = parts[0] + "." + parts[1];
    }

    const number = Number(val);

    if (!isNaN(number) && number > 9999.99) {
        return "9999.99";
    }

    return val;
}

export async function ImagerPicker() {
  const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ['images'],
    allowsEditing: false,
    quality: 1,
  });

  if (!result.canceled) {
    return result.assets[0];
  }

  return null;
}
 export async function RefreshGame() {
       const result =  await query_request.GetGamesDb();
      if(!result){return}
       return result;
      
      }

      export function OrderGamesByDate(games: GameFormat[]): GameFormat[] {
  return [...games].sort((a, b) => {
    const dateA = StringToDate(a.dateaddgame);
    const dateB = StringToDate(b.dateaddgame);

    return dateA.getTime() - dateB.getTime();
  });
}