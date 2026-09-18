export interface SteamGame {
  steam_appid: number;
  name: string;
  short_description: string;
  header_image: string;
}

export interface SteamGameTiny {
  steam_appid: number;
  name: string;
  short_description: string;
  tiny_image: string;
}
 export class SteamApi{


static async getGame(appId: number): Promise<SteamGame | null> {
  const response = await fetch(
    `https://store.steampowered.com/api/appdetails?appids=${appId}`
  );

  const json = await response.json();

  if (!json[appId]?.success) {
    return null;
  }
  console.log(json[appId].data)
  return json[appId].data;
}



static async getGameByName(name: string): Promise<SteamGameTiny[] | null> {
  const response = await fetch(
   `https://store.steampowered.com/api/storesearch/?term=${encodeURIComponent(name)}&l=portuguese&cc=BR`
  );

  const json = await response.json();

  return json.items;
}


}
 