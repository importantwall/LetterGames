import { Link } from "expo-router";
import { View, Text, ImageBackground, Pressable,Image, TextInput } from "react-native";
import { styles } from "@/styles/styles";
import { statobjs } from "@/class/GameClass";
import { query_request } from "@/database/query_Requst";
import { useState, useEffect } from "react";

export default function IndexPage() {

  const [namechannge,setnamechannge] = useState<string>()
  const [, setRefresh] = useState(0);

 function AlterarNome(val : string) {
  if( statobjs.User)
  {
 statobjs.User.nameuser = val;
 setnamechannge("");
  }
   

    // Força a renderização novamente
    setRefresh(prev => prev + 1);
  }
  return (
    <View style={{ flex: 1,
        width: "100%",
        backgroundColor: "",}}>
     <ImageBackground
            source={require("../../assets/FundoLetterGames.png")}
            style={{ flex: 1 }}
            resizeMode="cover"
          >

            <View style={{marginTop: 100, alignSelf: "center" , height: 230, width: 230,  justifyContent: "center"}}>
<Pressable onPress={() => console.log("Opa")} style={{  width: 75,  height: 75, borderRadius: 55, bottom: 55, left: 20}}>
  <Image style={{width: 185, height: 185 , borderRadius : 95}} source={{uri: statobjs.User?.imglocal}}></Image>
            </Pressable>
            </View>

<View style={{height: 40, width: 450, backgroundColor: "#252525", alignSelf: "center"}}></View>

          <View style={{flex: 1}}>
           <View style={{flexDirection: "row", gap: 10}}>
            <Text style={{color:"white", alignSelf: "center", left: 10}}>Alterar Nome</Text>
            <TextInput onSubmitEditing={()=> {{query_request.UpdateUser(String(namechannge)); AlterarNome(String(namechannge)) }}} onChangeText={setnamechannge} value={namechannge} style={{height: 40, width: 225, backgroundColor: "white", borderRadius: 45, left: 10, fontSize: 17, textAlign: "center" }}placeholder={statobjs.User?.nameuser}></TextInput>
           </View>

          </View>
          <View style={{flex: 1, justifyContent: "flex-end"}}>

            <Pressable style={{height: 35, width : 110, backgroundColor: "#772323", borderRadius: 30, top: 25, left: 10, justifyContent: "center"}} onPress={()=> {query_request.DeleteAllGames()}}>
  <Text style={{alignSelf: "center", color: "white"}}>Apagar Games</Text>
            </Pressable>
        

             <View style={{height: 35, width : 110, backgroundColor: "#772323", borderRadius: 30, alignSelf: "flex-end", bottom: 10, justifyContent: "center"}}>
              <Text style={{alignSelf: "center", color: "white"}}>Apagar Dados</Text>
             </View>
          </View>
          </ImageBackground>
    </View>
  );
}