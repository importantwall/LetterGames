import { StyleSheet, Text, View, Pressable, Image, ImageBackground, ScrollView } from "react-native"
import { styles } from "../../styles/styles";
import { icons } from "../../assets/searchimg";
import { Background } from "expo-router/build/react-navigation";
import { Tabs } from "react-native-screens";
import { useState } from "react";
import * as comp from '../../componentes';
import { SafeAreaView } from "react-native-safe-area-context";
 


export default function home()
{  const [tab, setTab] = useState("perfil");
   const [clicado, setClicado] = useState(false);
    return(
      
      <View style={styles.background}>
    
        <View style={styles.container}>
          <Image source={require("../../assets/logo.png")} style={{width: 85, height: 85, top: 60}}></Image>
           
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

     
    <View style={{backgroundColor:'transparent',height: 75, width: "100%"}}>
 <Pressable onPress={() => console.log("Opa")} style={styles.user}>
            </Pressable>
    </View>
    


<View style={{backgroundColor: "#181818" , width: "100%",height: 20, top:1}}>
      <Text style={{color: "white", alignSelf: "center"}}>Jogado Recentemente</Text>

    </View>


<View style ={{flex: 1 , top: 0, backgroundColor: "transparent"}}>
<ScrollView horizontal showsHorizontalScrollIndicator={false} style={{backgroundColor: "trasparent", flex: 1 }} contentContainerStyle={{ paddingEnd: 25}} >
  <View style={{flexDirection: "row", gap: 20,flexWrap: "wrap",flex: 1 }} >

 <comp.CreateCard></comp.CreateCard>
 <comp.CreateCard></comp.CreateCard>
 <comp.CreateCard></comp.CreateCard>
 <comp.CreateCard></comp.CreateCard>
 <comp.CreateCard></comp.CreateCard>
 <comp.CreateCard></comp.CreateCard>
 <comp.CreateCard></comp.CreateCard>
 <comp.CreateCard></comp.CreateCard>

  </View>

</ScrollView>

</View>






    <View style={{backgroundColor: "#181818" , width: "100%",height: 20}}>
      <Text style={{color: "white" , alignSelf: "center"}} >Jogos Favoritos</Text>
    </View>




    <View style={{flex: 1 , top: 0, backgroundColor: "transparent"}} >

   
<ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ flex : 1}} contentContainerStyle={{padding: 0, paddingEnd: 25}} >

  <View style={{flexDirection: "row", gap: 20,flexWrap: "wrap",flex: 1,backgroundColor:"transparent" }} >
 <comp.CreateCard></comp.CreateCard>
 <comp.CreateCard></comp.CreateCard>
 <comp.CreateCard></comp.CreateCard>
 <comp.CreateCard></comp.CreateCard>
 <comp.CreateCard></comp.CreateCard>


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