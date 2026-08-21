import { StyleSheet, Text, View, Pressable, Image, ImageBackground } from "react-native"
import { styles } from "../styles/styles";
import { icons } from "../assets/searchimg";
import { Background } from "expo-router/build/react-navigation";

export default function IndexPage(){
return (
    <View style={styles.background}>

      <View style={styles.container}>
        <Pressable onPress={() => console.log("Opa")} style={styles.user}>
        </Pressable>
      </View>







     <ImageBackground source={require("../assets/FundoLetterGames.png")} style={{flex : 1}} resizeMode="cover" >

<View style={{backgroundColor:'transparent', height: 300, width: 450 }}>
<View style={{backgroundColor: "#181818" , width: "100%",height: 20, top: 100}}>
  <Text style={{color: "white", alignSelf: "center"}}>Jogado Recentemente</Text>
</View>
</View>

<View style={{backgroundColor :'transparent',height:"100%", width:'100%', }}>
<View style={{backgroundColor: "#181818" , width: "100%",height: 20}}></View>
</View>
      </ImageBackground>
   

    




















  <View style={styles.containerbottom}>
      
          <Pressable onPress={() => console.log("Opa")} style={styles.Buttonleft}>
             <icons.BuscarGame width={50} height={50}  ></icons.BuscarGame>
        </Pressable>
<Pressable onPress={() => console.log("Opa")} style={styles.ButtomDown}>
             <icons.AddGame width={50} height={50} fill={"black"}  ></icons.AddGame>
        </Pressable>
<Pressable onPress={() => console.log("Opa")} style={styles.Buttonright}>
             <icons.Bibliotecaicon width={50} height={50}  ></icons.Bibliotecaicon>
        </Pressable>
        
  </View>



       </View>
)
}
