import { StyleSheet, Text, View, Pressable, Image } from "react-native"
import { styles } from "../styles/styles";
import { icons } from "../assets/searchimg";

export default function IndexPage(){
return (
    <View style={styles.background}>

      <View style={styles.container}>
        <Pressable onPress={() => console.log("Opa")} style={styles.user}>
        </Pressable>
      </View>

      <Image source={require("../assets/FundoLetterGames.png")}>

      </Image>
      <Text>Opa APP</Text>

    

  <View style={styles.containerbottom}>
      <Pressable onPress={() => console.log("Opa")} style={styles.ButtomDown}>
             <icons.AddGame width={50} height={50} fill={"black"}  ></icons.AddGame>
        </Pressable>
          <Pressable onPress={() => console.log("Opa")} style={styles.Buttonright}>
             <icons.Bibliotecaicon width={50} height={50}  ></icons.Bibliotecaicon>
        </Pressable>

         <Pressable onPress={() => console.log("Opa")} style={styles.Buttonleft}>
             <icons.BuscarGame width={50} height={50}  ></icons.BuscarGame>
        </Pressable>

        
  </View>



       </View>
)
}
