import { Tabs } from "expo-router";
import React from "react";
import { Pressable, Text, View, Image, TouchableOpacity } from "react-native";
import { styles } from "../../styles/styles";
import { icons } from "../../assets/searchimg";
function CustomTabBar({})
{
return(
<View>
  {/* Adicionar Botoes Personalizados */}
</View>
)
  
  
  

}
export default function Layout() {
  return (


  <Tabs screenOptions={{
    headerShown: false,

      
    
    tabBarStyle :{
      height: 90,
      backgroundColor : "#000000",
      borderColor : "transparent"
      },
      tabBarActiveTintColor: "white",
       tabBarInactiveTintColor: "white"
       
      }}>
    
  <Tabs.Screen name="index" options={{title: "", tabBarIcon:({})=>(
    <icons.BuscarGame width={45} height={45}  ></icons.BuscarGame>
  )}}></Tabs.Screen>


   <Tabs.Screen name="addgame" options={{title: "", tabBarIcon:({})=> (
      <View style={styles.ButtomDown}>
    <icons.AddGame width={45} height={45}  ></icons.AddGame>
     </View>
   )}}/>




   <Tabs.Screen name="home" options={{title: "", tabBarIcon:({}) => (

   
        <icons.user width={45} height={45}   ></icons.user>
    
    
 
   )
   }}
   />

</Tabs>
  );
}