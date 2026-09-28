import { useLocalSearchParams } from "expo-router";
import { View,Text,ImageBackground, Pressable, TextInput, Alert, KeyboardAvoidingView,Platform, Keyboard} from "react-native";
import { Image } from 'expo-image';
import { SteamApi } from "@/api/SteamApi";
import { SteamGame } from '@/api/SteamApi';
import { useEffect, useState } from 'react';
import { styles } from "@/styles/styles";
import * as comp from '../componentes';
import * as utils from "../class/utilitys"
import { icons } from "@/assets/searchimg";
import {monthname} from "../enums/enums"
 

export default function GamePerfil() {
const { id } = useLocalSearchParams();

  const stars = [1, 2, 3, 4, 5];

  const [game, setGame] = useState<SteamGame | null>(null);
  const [starsnum, setStarsnum] = useState<number>(0);
  const [hourssnum, sethoursnum] = useState<string>("0");
  const [bClickPlan, setbClickPlan] = useState<boolean>(false);
  const [bClickVerif, setbClickVerif] = useState<boolean>(false);
    const [btextperc, settextperc] = useState<boolean>(false);
  function CheckStars(num: number) {
    setStarsnum(num);
  }

  useEffect(() => {
    async function LoadGame() {
      const result = await SteamApi.getGame(Number(id));
      setGame(result);
    }

    LoadGame();
  }, [id]);


  const [percentage, setPercentage] = useState(0);

const handleTouchMove = (e: any) => {
  const { locationX, locationY } = e.nativeEvent;

  console.log(locationX, locationY);
// interação com porcetagem

   const size = 120;
  const center = size / 2;

  const dx = locationX - center;
  const dy = locationY - center;

  let angle = Math.atan2(dy, dx) * (180 / Math.PI);

  angle += 90;

  if (angle < 0) {
    angle += 360;
  }

  const percent = Math.round((angle / 360) * 100);

  setPercentage(percent);
};
  return (
    <View
      style={{
        flex: 1,
        width: "100%",
        backgroundColor: "red",
      }}
    >
      <ImageBackground
        source={require("../assets/FundoLetterGames.png")}
        style={{ flex: 1 }}
        resizeMode="cover"
      >

        <View style={styles.container}>
          <ImageBackground
            source={{ uri: game?.background }}
            style={{
              height: 318,
              width: 491,
              alignSelf: "center",
            }}
          >

          <Image
            source={{ uri: game?.header_image }}
            style={{
              height: 218,
              width: 400,
              alignSelf: "center",
              top: "3%",
            }}
            contentFit="fill"
          />

          <View style={{backgroundColor: "#0e14473a" ,width: 415, alignSelf: "center" , top: 10 ,borderRadius: 30, boxShadow: "0px 4px 10px rgba(0,0,0,0.5)"}}>
<Text style={{color: "white", fontSize: 30, textAlign: "center"}} numberOfLines={2} ellipsizeMode="tail">{game?.name}</Text>
          </View>

          </ImageBackground>



<View style={{backgroundColor: "#0e14477a", height: 90, width: 400, top: 0,borderRadius: 30, alignSelf: "center" , boxShadow: "2px 0px 10px rgba(7, 78, 105, 0.97)",}}>

        <View
          style={{
            alignSelf: "center",
            flexDirection: "row",
            gap: 20,
            flexWrap: "wrap",
            top: 5,
          }}
        >

          {stars.map((star, index) => (
            <Pressable
    key={star}
    onPress={() => CheckStars(star)}
    onLongPress={() => CheckStars(star - 0.5)}
  >
    {star <= starsnum ? (
      <icons.fullstar height={60} width={60} />
    ) : star - 0.5 === starsnum ? (
      <icons.midstar height={60} width={60} />
    ) : (

      <icons.offstar
        height={60}
        width={60}
        fill="#D9D9D9"
      ></icons.offstar>
    )}
  </Pressable>
          ))}

</View>
  </View>


<View style={{width: 350, height: 50,left: 10}}>
  <Text style={{fontSize: 20,color: "white",backgroundColor: "#0e14477a", borderRadius: 30, top: 15}}>Data: {utils.GetCurrectmonthName()} </Text>
</View>
<View style={{width : 100, height : 50, backgroundColor: "#072b79b2", borderRadius: 30}}>
  <TextInput style={{color: "white" , alignSelf: "center", fontSize: 20,}}
   keyboardType="numeric"
   value={hourssnum}
  onChangeText={(text)=>{
     text = utils.formateHourGame(text)    
     sethoursnum(text);
  }}
  
  
  ></TextInput>
</View>

<View style={{flexDirection:"row", backgroundColor: "", width: 360 , height: 90,right:35 , top: 100, gap: 20, alignSelf: "center"} }>
  <View style={{bottom: 0, alignSelf: "center"}}>
  <Pressable onPress={()=> {setbClickPlan(!bClickPlan)}}>

    {bClickPlan == false ?(
 <icons.platina height={100} width={100} fill={"#4b4b4b"}></icons.platina>
    ):(
    <icons.platina height={100} width={100} fill={"#a2a506"}></icons.platina>
    )}
  
   
      
  </Pressable>
  </View>

<View style={{ bottom: 0, alignSelf: "center" }}>
  <Pressable
    onTouchMove={handleTouchMove}
  >
    <comp.ProgressCircleInterac
      percentage={percentage}
      size={180}
      strokeWidth={30}
    />
  </Pressable>

<View style={{backgroundColor: "#0e3c9100",  position: "absolute",
    left: 60,
    top: 55,
    width: 60,
    borderRadius: 100,
    boxShadow: "2px 0px 10px rgba(7, 78, 105, 0.97)"}}>
  
 <TextInput
  style={{
    color: "white",
    fontSize: 30,
    alignSelf: "center"
  }}
  value={String(percentage)}
  keyboardType="numeric"
  returnKeyType="done"
  onFocus={()=>
  {
    console.log("Teste")
    settextperc(true);
  }
  }
  onSubmitEditing={()=>{
    console.log("acabou")
    settextperc(false);
    Keyboard.dismiss();
  }}
  onChangeText={(text) => {
  if (text === "") {
    setPercentage(0);
    return;
  }

  console.log(text)
  if(text.includes(",") || text.includes("-"))
{
Alert.alert("Seu Safado para de procurar bug")
text = "0";
}
  const value = Number(text);

  if (value > 100) {
    setPercentage(100);
    return;
  }

  if (value < 0) {
    setPercentage(0);
    return;
  }

  setPercentage(value);
}}
/>

 </View>
</View>

<View style={{bottom: 0, alignSelf: "center"}}>
  <Pressable onPress={() => {setbClickVerif(!bClickVerif)}}>
    {bClickVerif == false ? (
 <icons.VerificGameoff height={125} width={125} fill={"#4b4b4b"}></icons.VerificGameoff>
 
    ):(
 <icons.VerificGame height={125} width={125} ></icons.VerificGame>
    )}
    
  
  </Pressable>
  
</View>
   
  
</View>
<View style={{width: 430, height: 195, backgroundColor: "", top: 150}}>




</View>
 </View>



       




 
      </ImageBackground>
      
    </View>
  );
}