export interface SteamGame {
  steam_appid: number;
  name: string;
  short_description: string;
  header_image: string;
  background: string;
}

export interface SteamGameTiny {
  id: number;
  name: string;
  short_description: string;
  tiny_image: string;

}
 export class SteamApi{


static async getGame(appId: number): Promise<SteamGame | null> {

  try {
    const response = await fetch(
      `https://store.steampowered.com/api/appdetails?appids=${appId}`
    );

    const json = await response.json();

    const result = Object.values(json)[0] as any;

    if (!result?.success || !result.data) {
      console.log("Jogo não encontrado:", appId);
      return null;
    }


    return result.data;

  } catch (error) {
    console.log("Erro:", error);
    return null;
  }
}



static async getGameByName(name: string): Promise<SteamGameTiny[] | null> {
  const response = await fetch(
   `https://store.steampowered.com/api/storesearch/?term=${encodeURIComponent(name)}&l=portuguese&cc=BR`
  );

  const json = await response.json();

  return json.items;
}


}
 