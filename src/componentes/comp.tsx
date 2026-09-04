import { View, Text, Image } from 'react-native';
import{styles} from '../styles/styles'
import { icons } from "../assets/searchimg";

export function CreateCard() {
  return (
    <View>
       {/*  Template Carta Principal */}
     <View  style={styles.CardGame}>





<View style={{backgroundColor: "transparent", height: 30, width: 185, flexDirection: 'row'}}>





{/* Circulo de % */}
 <View style={{height: 27, width: 27, borderRadius: 20, backgroundColor: "green" ,left: 5,alignSelf: "center"}}>
       <View style={{height: 14, width: 14, borderRadius: 20, backgroundColor: "#142447", alignSelf: "center", top: "25%"}}>
        </View>
        </View>



<View style={{height: 35 , width: 100, backgroundColor: "transparent", left: 56, flexDirection: "row", gap: 0}}>

<View style={{height:25, width: 35, borderRadius: 5, backgroundColor: "#041438", alignSelf: "center", right: 10}}>
  <Text style={{color: "white", fontSize: 10, alignSelf:"center", top:"25%"}}>252,1H</Text>
</View>
<icons.platina width={25} height={25} style={{ alignSelf: "center"}} ></icons.platina>
<icons.VerificGame  width={40} height={40} style={{ bottom: 2}}>
</icons.VerificGame>
</View>

</View>




      <View style={{flex: 1, justifyContent: "center" }}>
 





        <Image source={require("../assets/gta6.jpg")} style={styles.ImageStyle}>

        </Image>
      </View>
        
      
     </View>
    </View>
  );
}