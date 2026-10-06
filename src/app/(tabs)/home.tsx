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
import { GameFormat } from "@/class/GameClass";
import * as utils from "../../class/utilitys"
import { useFocusEffect } from "expo-router";




export default function home()
{  const [tab, setTab] = useState("perfil");
   const [clicado, setClicado] = useState(false);
   const [games, setGames] = useState<GameFormat[]>([]);

    
         async function RefreshGame() {
    const result = await query_request.GetGamesDb();

    if (!result) return;
    
    setGames(utils.OrderGamesByDate(result));
  }
    
     useFocusEffect(
    useCallback(() => {
      RefreshGame();
    }, [])
  );
       console.log(games[0]?.nameGame)
    return(
      
      <View style={styles.background}>
    
        <View style={styles.container}>
       

          <Image source={require("../../assets/logo.png")} style={{width: 85, height: 85, top: 30}}></Image>
           
          </View>
    
    
      
      <View style={{ flexDirection: "row",gap:1, height: 35, backgroundColor: "black"  }}>
        <Pressable onPress={() => {setTab("perfil");
         setClicado(!clicado);
         console.log(tab);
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
            </Pressable>

            <View style={{justifyContent: "center", width: 115, height : 90, bottom: 75, backgroundColor: ""}}>











              
             


              <View style={{top: 5, left: 11, flexDirection: "row"}}><comp.ProgressCircle percentage={100} size={20} strokeWidth={5}></comp.ProgressCircle>
              <Text style={{fontSize: 15, color: "white", top: 0 , left: 15}}>{25}</Text>
              
              </View>

            <View style={{flexDirection: "row"}}>
              
          <icons.platina height={25} width={25} fill={"#a2a506"} style={{bottom: 1 ,left: 7, top: 20}}></icons.platina>
           <Text style={{fontSize: 15, color: "white", top: 20 , left: 23}}>{12}</Text>
          </View> 
          <View style={{flexDirection: "row"}}>
            <icons.VerificGame height={35} width={35}  style={{left: 3, top: 25}} ></icons.VerificGame>
            <Text style={{fontSize: 15, color: "white", top: 30 , left: 15}}>{24}</Text>
          </View>
         
           </View>
   

 
    </View>
   


<View style={{backgroundColor: "#181818" , width: "100%",height: 20, top:1}}>
      <Text style={{color: "white", alignSelf: "center"}}>Jogado Recentemente</Text>

    </View>


<View style ={{flex: 1 , top: 0, backgroundColor: "transparent"}}>
<ScrollView horizontal showsHorizontalScrollIndicator={false} style={{backgroundColor: "trasparent", flex: 1 }} contentContainerStyle={{ paddingEnd: 25}} >
  <View style={{flexDirection: "row", gap: 20,flexWrap: "wrap",flex: 1 }} >
{games.slice(-5 ).map((game) => (
  <comp.CreateCard
    key={game.id}
    game={game}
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

{games
  .filter((game) => game.favor === 1)
  .slice(-5)
  .map((game) => (
    <comp.CreateCard
      key={game.id}
      game={game}
    />
  ))}

  </View>


</ScrollView>










 

    </View>
    




    
          </ImageBackground>
       
      )}

      {tab === "library" && (
        <View>
          <Text>library</Text>
        </View>
      )}

      {tab === "whishlist" && (
        <View>
          <Text>whishlist</Text>
        </View>
      )}
    
    {tab === "list" && (
        <View>
          <Text>list</Text>
        </View>
      )}
    
    
   
        
    
        
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
      
           </View>
           )
}