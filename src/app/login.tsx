import { router } from "expo-router";
import { View, Text, Pressable, ImageBackground, Image, TextInput, Alert } from "react-native";
import { query_request } from "@/database/query_Requst";
import { styles } from "../styles/styles";
import { useEffect, useState } from "react";
import * as utils from "../class/utilitys"
import { UserFormat, statobjs } from "@/class/GameClass";
 import { Asset } from "expo-asset";
export default function Login() {
  

  
  const [btnsalvar,setbtnsalvar] = useState<boolean>(false)
  const [userinfo, setuserinfo] = useState<UserFormat>()
  const [nameuser,setnameuser] = useState<string>("")
  const [Textinput,setTextinput] = useState<boolean>(true)
 const [Imgnameuser, setImgnameuser] = useState<string | null>(null);
async function Checkinfo(){

  if(!nameuser.trim() || Imgnameuser == utils.nullimage)
  {
    Alert.alert("Preencher Campo ou Selecionar uma Imagem")
    return
  }

setbtnsalvar(true)
setTextinput(false)
console.log("imagem é" + String(Imgnameuser))
console.log("Nome é" + nameuser)
if(Imgnameuser)
{
  console.log("Salvando aki")
 await query_request.SaveUser(String(Imgnameuser),nameuser)
}

}


  useEffect(() => {
  async function LoadUser() {
    await query_request.getDB();

const users: number = await query_request.UserCheck();
   if( users == 0)
   {
    // nao tem user
        setbtnsalvar(false)
    setTextinput




   }else{
setbtnsalvar(true)
setTextinput(false)
statobjs.User =  await query_request.GetUser();
 setImgnameuser(String(statobjs.User?.imglocal))
   }
  }

  LoadUser();
}, []);
  return (
    <View style= {styles.background}>



      <ImageBackground source={require("../assets/FundoLetterGames.png")} style={{flex : 1}} resizeMode="cover">
     <Image source={require("../assets/logo.png")} style={{width: 100, height: 100, top: 20}}>
    </Image>
     <View style={{top: "20%"}}>
      <Pressable style={{  width: 175,
  height: 175,
  borderRadius: 155,
  backgroundColor: "#0d113f",
  alignSelf : "center", bottom: 55 , justifyContent: "center"}} onPress={ async() => {
          const img = await utils.ImagerPicker();
            if (img) {
      setImgnameuser(img.uri);
    }
      }}>
   <Image
    source={
      Imgnameuser
        ? { uri: Imgnameuser }
        : require("../assets/None.png")
    }
    style={{
      width: 150,
      height: 150,
      borderRadius: 100,
      alignSelf: "center",
    }}
  />

      </Pressable>
   
      {
        Textinput == true && (
<TextInput style={{height: 40, width: 350, backgroundColor: "white", alignSelf: "center", borderRadius:30}} placeholder="Nome de Usuario" onChangeText={setnameuser} value={nameuser}></TextInput>

        )
      }
    
{
 !btnsalvar == true &&(


<Pressable onPress={() => {{{Checkinfo()}}}}
      
       style={{width: 130, height: 30,backgroundColor: "#1F386E" , alignSelf: "center", top: 30, borderRadius: 30 }}>
 <Text style={{alignSelf : "center", color: "white", fontSize : 18}}>Salvar</Text>
     
      </Pressable>

 )


}












    <View>


{
//Salvar
  btnsalvar == true && (
  <Pressable onPress={() => {{router.push("/(tabs)/home"  )}}} 
   
       
       
       style={{width: 140, height: 40,backgroundColor: "#1F386E" , alignSelf: "center", borderRadius: 30 , justifyContent: "center", bottom: 20}}>

 <Text style={{alignSelf : "center", color: "white", fontSize : 20}}>Entrar</Text>
  
      </Pressable>
  )
}

      
    
      </View>
</View>



        </ImageBackground>
    </View>
  );
}