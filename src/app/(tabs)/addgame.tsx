import { View, TextInput,ImageBackground, Pressable } from "react-native";
import { styles } from "../../styles/styles";
import { icons } from "../../assets/searchimg";
import { useEffect, useState } from "react";
import { SteamApi } from "@/api/SteamApi";
import { SteamGameTiny } from "@/api/SteamApi";
import * as comp from '../../componentes';
import {router} from 'expo-router'





function GameFinds({ games }: { games: SteamGameTiny[] }) {


  const componentes = [];
  console.log(games.length)
  for (let i = 0; i < games.length; i++) {
    componentes.push(
      <comp.CreateCardTiny
        key={i}
        game={games[i]}
      />
    );
  }
  
  return componentes;
}




export default function AddGame() {
  const [text,setText] = useState('');
const [games, setGames] = useState<SteamGameTiny[]>([]);

  


   async function RefreshGame() {
    const result =  await SteamApi.getGameByName(text);
   if(!result){return}
    setGames(result);
   }

   useEffect(()=>
  {
    RefreshGame();
  })
  return (
    <View style= {styles.background}>
         <ImageBackground source={require("../../assets/FundoLetterGames.png")} style={{flex : 1}} resizeMode="cover" >

         
         <View style={{top: "25%"}}>
        <TextInput onChangeText={setText} value={text} placeholder="Digite nome do jogo..." style={{backgroundColor: "white", width: 350, height:35,borderRadius: 30, alignSelf: "center"}}>
        </TextInput>
        
        <View style={{flexDirection:"row", height: 450, width: 360, backgroundColor: "#1f4db350", alignSelf: "center", gap: 10, flexWrap: "wrap", top: 10, boxShadow: "-5px 4px 10px rgba(0,0,0,0.5)" }}>
<comp.CreateCardTiny game={games[0]}></comp.CreateCardTiny>
<comp.CreateCardTiny game={games[1]}></comp.CreateCardTiny>
<comp.CreateCardTiny game={games[2]}></comp.CreateCardTiny>
<comp.CreateCardTiny game={games[3]}></comp.CreateCardTiny>
<comp.CreateCardTiny game={games[4]}></comp.CreateCardTiny>
<comp.CreateCardTiny game={games[5]}></comp.CreateCardTiny>
<comp.CreateCardTiny game={games[6]}></comp.CreateCardTiny>
<comp.CreateCardTiny game={games[7]}></comp.CreateCardTiny>
<comp.CreateCardTiny game={games[8]}></comp.CreateCardTiny>
<comp.CreateCardTiny game={games[9]}></comp.CreateCardTiny>

        </View>
        
        </View>
    

         <View style={{backgroundColor: "#0E2456", width: 50, height:50,borderRadius: 50, alignSelf: "flex-end",  marginTop: 300, right: 50} }>
          <Pressable onPress={()=>{
            router.push({
  pathname: '/gamePerfil',
  params: { id: -1,
          screentype : "SearchGameCustom",
          }
          })}}>
<icons.GearGame width={50} height={50} style={{}}></icons.GearGame>
          </Pressable>
         
         </View>

         
         </ImageBackground>
    </View>
  )
}