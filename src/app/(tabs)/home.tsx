import { StyleSheet, Text, View, Pressable, Image, ImageBackground, ScrollView } from "react-native"
import { styles } from "../../styles/styles";
import { icons } from "../../assets/searchimg";
import { Background } from "expo-router/build/react-navigation";
import { Tabs } from "react-native-screens";
import { useEffect, useState, useCallback } from "react";
import * as comp from '../../componentes';
import { SafeAreaView } from "react-native-safe-area-context";
import { query_request } from "@/database/query_Requst";
import { SteamGame } from "@/api/SteamApi";
import { GameFormat, statobjs } from "@/class/GameClass";
import * as utils from "../../class/utilitys"
import { useFocusEffect } from "expo-router";




export default function home()
{  const [tab, setTab] = useState("perfil");
   const [clicado, setClicado] = useState(false);
   const [games, setGames] = useState<GameFormat[]>([]);    
   const [gamesByDate, setGamesByDate] = useState<Record<string, GameFormat[]>>({});
   const [imguser, setimguser] = useState<String>(String(statobjs.User?.imglocal));
   async function AjustGames( gamesdate : GameFormat[]){

   
  const gamedate = gamesdate.reduce<Record<string, GameFormat[]>>(
  (acc, game) => {
    
    const dategame = utils.StringToDate(game.dateaddgame);

    const month = dategame.getMonth();
    const year = dategame.getFullYear();

    // Usado somente para agrupar
    const monthKey = `${month}-${year}`;

    if (!acc[monthKey]) {
      acc[monthKey] = [];
    }

    // O objeto continua tendo:
    // dateaddgame: "5 Novembro 2026"
    acc[monthKey].push(game);

    return acc;
  },
  {}
);

setGamesByDate(gamedate)
   }



         async function RefreshGame() {
    const result = await query_request.GetGamesDb();
    if (!result) return;
    
    setGames(utils.OrderGamesByDate(result));
return result;

  }
    


     useFocusEffect(
    useCallback(() => {
async function Load(){
  if(statobjs.User  && imguser !== String(statobjs.User?.imglocal) )
  {
  setimguser(String(statobjs.User?.imglocal))
  }

 const gamesdate = await RefreshGame();
 if(!gamesdate){return}
AjustGames(gamesdate)
}
      
      Load();
    }, [])
  );
       
    return(
      
      <View style={styles.background}>
    
        <View style={styles.container}>
       

          <Image source={require("../../assets/logo.png")} style={{width: 85, height: 85, top: 30}}></Image>
           
          </View>
    
    
      
      <View style={{ flexDirection: "row",gap:1, height: 35, backgroundColor: "black"  }}>
        <Pressable onPress={() => {setTab("perfil");
         setClicado(!clicado);
         }}
        style={[styles.letterStyle,tab === "perfil" && styles.letterStyleoff]}>
          <Text style={{alignSelf: "center", color: "white"}}>Perfil</Text>
        </Pressable>

        <Pressable onPress={() => setTab("library") } style= {[styles.letterStyle,tab === "library" && styles.letterStyleoff]}>
          <Text style={{alignSelf: "center", color: "white"}}>Library</Text>
        </Pressable>

        <Pressable style={[styles.letterStyle,tab === "whishlist" && styles.letterStyleoff]} onPress={() => setTab("whishlist")}>
          <Text style={{alignSelf: "center", color: "white"}}>WhishList</Text>
        </Pressable>
        
        <Pressable style={[styles.letterStyle,tab === "list" && styles.letterStyleoff]} onPress={() => setTab("list")}>
          <Text style={{alignSelf: "center", color: "white"}}>List</Text>
        </Pressable>
      </View>







      {/* Conteúdo */}
      {tab === "perfil" && (
        <ImageBackground source={require("../../assets/FundoLetterGames.png")} style={{flex : 1}} resizeMode="cover" >

     
    <View style={{backgroundColor:'transparent',height: 105, width: "100%"}}>

<Pressable onPress={() => console.log("Opa")} style={styles.user}>
  <Image style={{width: 85, height: 85 , borderRadius : 55}} source={{uri: String(imguser)}}></Image>
            </Pressable>

            <View style={{justifyContent: "center", width: 115, height : 90, bottom: 75, backgroundColor: ""}}>











              
             


              <View style={{top: 5, left: 11, flexDirection: "row"}}><comp.ProgressCircle percentage={100} size={20} strokeWidth={5}></comp.ProgressCircle>
              <Text style={{fontSize: 15, color: "white", top: 0 , left: 15}}>{statobjs.User?.percent_Game}</Text>
              
              </View>

            <View style={{flexDirection: "row"}}>
              
          <icons.platina height={25} width={25} fill={"#a2a506"} style={{bottom: 1 ,left: 7, top: 20}}></icons.platina>
           <Text style={{fontSize: 15, color: "white", top: 20 , left: 23}}>{statobjs.User?.plan}</Text>
          </View> 
          <View style={{flexDirection: "row"}}>
            <icons.VerificGame height={35} width={35}  style={{left: 3, top: 25}} ></icons.VerificGame>
            <Text style={{fontSize: 15, color: "white", top: 30 , left: 15}}>{statobjs.User?.complete_Game}</Text>
          </View>
         
           </View>
   

 
    </View>
   


<View style={{backgroundColor: "#181818" , width: "100%",height: 20, top:1}}>
      <Text style={{color: "white", alignSelf: "center"}}>Jogado Recentemente</Text>

    </View>

 {/* Jogados Recentemente */}
<View style ={{flex: 1 , top: 0, backgroundColor: "transparent"}}>
<ScrollView horizontal showsHorizontalScrollIndicator={false} style={{backgroundColor: "trasparent", flex: 1 }} contentContainerStyle={{ paddingEnd: 25}} >
  <View style={{flexDirection: "row", gap: 20,flexWrap: "wrap",flex: 1 }} >
{games.slice(0 , 5 ).map((game) => (
  <comp.CreateCard
    key={game.id}
    game={game}
    id={game.id}
  />
))}
  </View>

</ScrollView>

</View>






    <View style={{backgroundColor: "#181818" , width: "100%",height: 20}}>
      <Text style={{color: "white" , alignSelf: "center"}} >Jogos Favoritos</Text>
    </View>




    <View style={{flex: 1 , top: 0, backgroundColor: "transparent"}} >

   
<ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ flex : 1}} contentContainerStyle={{padding: 0, paddingEnd: 25}} >

  <View style={{flexDirection: "row", gap: 20,flexWrap: "wrap",flex: 1,backgroundColor:"transparent" }} >
 {/* Jogos Favoritos */}
{games
  .filter((game) => game.favor === 1)
  .slice(-5)
  .map((game) => (
    <comp.CreateCard
      key={game.id}
      game={game}
      id={game.id}
    />
  ))}

  </View>


</ScrollView>










 

    </View>
    




    
          </ImageBackground>
       
      )}

      {tab === "library" && (
           <ImageBackground source={require("../../assets/FundoLetterGames.png")} style={{flex : 1}} resizeMode="cover" >
           
           <ScrollView>
            <View style={{backgroundColor:'',height: "100%", width: "100%"}}>

          {

            Object.entries(gamesByDate).map(([date, gamesDate]) => (
  <comp.Librarycards
    key={date}
    date={date}
    game={gamesDate}
  />
))
          }


            </View>
           
          </ScrollView>
           
           
           
           </ImageBackground>
 
      )}

      {tab === "whishlist" && (
        <View>
          <Text>whishlist</Text>
        </View>
      )}
    
    {tab === "list" && (

       <View></View>
      )}
    
    
   
        
    
        
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
      
           </View>
           )
}