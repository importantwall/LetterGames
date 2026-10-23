import { useLocalSearchParams } from "expo-router";
import { View,Text,ImageBackground, Pressable, TextInput, Alert, KeyboardAvoidingView,Platform, Keyboard, ScrollView} from "react-native";
import { Image } from 'expo-image';
import { SteamApi } from "@/api/SteamApi";
import { SteamGame } from '@/api/SteamApi';
import { useEffect, useState } from 'react';
import { styles } from "@/styles/styles";
import * as comp from '../componentes';
import * as utils from "../class/utilitys"
import { icons } from "@/assets/searchimg";
import {monthname} from "../enums/enums"
import { query_request } from "@/database/query_Requst";
import { GameFormat } from "@/class/GameClass";
 import { Asset } from "expo-asset";
import {router} from 'expo-router'
import { useRef } from 'react';
import { captureRef } from 'react-native-view-shot';
import { ShareGameCache } from "@/class/GameClass";

export default function GamePerfil() {
const { id, screentype } = useLocalSearchParams();
//Passar id Do Banco de separada do ID da API
  const stars = [1, 2, 3, 4, 5];
  const [game, setGame] = useState<SteamGame | null>(null);
  const [starsnum, setStarsnum] = useState<number>(0);
  const [hourssnum, sethoursnum] = useState<string>("0");
  const [bClickPlan, setbClickPlan] = useState<boolean>(false);
  const [bClickVerif, setbClickVerif] = useState<boolean>(false);
  const [btextperc, settextperc] = useState<boolean>(false);
  const [dategame, setdategame] = useState<string>(utils.GetCurrectmonthName());
  const [bfavorit, setfavorit] = useState<boolean>(false);
  const [btextFix, setbtextFix] = useState<boolean>(false);
  const [bDeletebtn, setDeletebtn] = useState<boolean>(false);
  const[bcanscroll, setcansroll] = useState<boolean>(true);
  const [screentypevar, setscreentype] = useState<string>(String(screentype));
  const[bselectImage, setbselectImage] = useState<boolean>(true);
  const[btextEdit, setextEdit] = useState<boolean>(false);
    const [reviewtext, setreviewtext] = useState<string>("");
    const cardRef = useRef<View>(null);
  function CheckStars(num: number) {
    console.log(num);
    setStarsnum(num);
  }
  async function SaveGamefunc()
  {
 await query_request.SaveGame(Number(game?.steam_appid),Number(bClickPlan),Number(hourssnum),percentage,Number(bClickVerif),starsnum,dategame,String(game?.header_image),Number(bfavorit),String(game?.name),Number(id),String(reviewtext))

  await query_request.GetGamesdebug();
  }

  useEffect(() => {
    async function LoadGame() {
      const result = await SteamApi.getGame(Number(id));

      if(!result)
      {
if (screentype === "SearchGameCustom")
  {

  
        const fundoUri = Asset.fromModule(
  require("../assets/FundoLetterGames.png"),
        ).uri;
  const Templatenone = Asset.fromModule(
  require("../assets/None.png")
  ).uri
        //Para GamePerfil Custom
       let resultcustom: SteamGame = {
       steam_appid: -1,
       name: "",
       short_description: "",
       header_image: Templatenone,
       background: fundoUri  
};
   setbselectImage(false);
   setextEdit(true);
//Else Caso seja SearchGameCustomLoad carrega busca e carrega no banco
  setGame(resultcustom);
  console.log(game?.steam_appid)
  } else
  {
     const gamecustom : GameFormat | null = await query_request.GetGamesIDCustom(Number(id))

     console.log("ID da Game e isso ai : " + id)
const fundoUri = Asset.fromModule(
  require("../assets/FundoLetterGames.png"),
        ).uri;
   let resultcustom: SteamGame = {
       steam_appid: -1,
       name: String(gamecustom?.nameGame),
       short_description: "",
       header_image: String(gamecustom?.imageUri),
       background: fundoUri  
  }
  setGame(resultcustom);

//Buscar Dados de Jogos Custom no Banco com id -1
 setStarsnum(Number(gamecustom?.rating))
 setPercentage(Number(gamecustom?.percent_Game))
 setbClickPlan(Boolean(gamecustom?.plan))
 setbClickVerif(Boolean(gamecustom?.complete_Game))
 sethoursnum(String(gamecustom?.hours))
 setfavorit(Boolean(gamecustom?.favor))
setdategame(String(gamecustom?.dateaddgame))
setreviewtext(String(gamecustom?.reviewdesc))
ShareGameCache.game = gamecustom;
setDeletebtn(true)


  }
      }

    if(screentypevar == "SearchGameLoad")
{
  // Buscar Game que da Steam APi no bando sqlite
 const gameload : GameFormat | null = await query_request.GetGamesID(Number(id))
 if(gameload)
 {
 setStarsnum(Number(gameload?.rating))
 setPercentage(Number(gameload?.percent_Game))
 setbClickPlan(Boolean(gameload?.plan))
 setbClickVerif(Boolean(gameload?.complete_Game))
 sethoursnum(String(gameload?.hours))
 setfavorit(Boolean(gameload?.favor))
setdategame(String(gameload?.dateaddgame))
setreviewtext(gameload.reviewdesc)
ShareGameCache.game = gameload;
}
if( await query_request.CheckGame(Number(gameload?.idAPI)))
{
setDeletebtn(true)

}else
{
  setDeletebtn(false)
}

}

    if(result)
    {
  setGame(result);
    }
    
    }
    //Carregar Dados do Game se ele já estiver adicionado.

    
    LoadGame();
  }, [id]);


  const [percentage, setPercentage] = useState(0);


 


const handleTouchMove = (e: any) => {
  setcansroll(false);
  const { locationX, locationY } = e.nativeEvent;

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
        backgroundColor: "",
      }}
    >
     
      <ImageBackground
        source={require("../assets/FundoLetterGames.png")}
        style={{ flex: 1 }}
        resizeMode="cover"
      >
         <ScrollView style={{flex: 1}}
         scrollEnabled={bcanscroll}
          contentContainerStyle={{
    paddingBottom: 200,
  }} >
        <View style={{height: "100%"}}>
          <ImageBackground
            source={
          { uri: game?.background }
  }
            style={{
              height: 318,
              width: 491,
              alignSelf: "center",
            }}
          >
<Pressable
onPress={async () => {
  const img = await utils.ImagerPicker();
  console.log(game?.header_image);
  if (img?.uri) {
    setGame(prev => {
      if (!prev) return null;

      return {
        ...prev,
        header_image: img.uri
      };
    });
  }
  console.log(game?.header_image);
}}
disabled={bselectImage}>
     <Image
            source={ 
      
           { uri: game?.header_image } }
            style={{
              height: 218,
              width: 400,
              alignSelf: "center",
              top: "3%",
            }}
            contentFit="fill"
          />
</Pressable>
          <View style={{backgroundColor: "#0e14473a" ,width: 415, alignSelf: "center" , top: 10 ,borderRadius: 30, boxShadow: "0px 4px 10px rgba(0,0,0,0.5)"}}>
<TextInput
 style={{color: "white", fontSize: 30, textAlign: "center"}} numberOfLines={2} editable={btextEdit}
 onChangeText={()=>{console.log("Chamando")}}
onEndEditing={(event) => {
  const value = event.nativeEvent.text;

  setGame(prev => {
    if (!prev) return null;

    return {
      ...prev,
      name: value
    };
  });
  console.log(value)
}}
 >{game?.name}
 
 </TextInput>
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
  <Text style={{fontSize: 20,color: "white",backgroundColor: "#0e14477a", borderRadius: 30, top: 15}}>Data: {dategame} </Text>
</View>



<View style={{flexDirection:"row", backgroundColor: "#102855", width: 425 , height: 220, gap: 5, alignSelf: "center", justifyContent: "center", borderRadius: 30, boxShadow: "0px 4px 10px rgba(0,0,0,0.5)"} }>
  <View style={{bottom: 15, alignSelf: "center"}}>
  <Pressable onPress={()=> {setbClickPlan(!bClickPlan)}}>

    {bClickPlan == false ?(
 <icons.platina height={100} width={100} fill={"#4b4b4b"}></icons.platina>
    ):(
    <icons.platina height={100} width={100} fill={"#a2a506"}></icons.platina>
    )}
  
   
      
  </Pressable>

  <View style={{width : 100, height : 50, backgroundColor: "#072b79b2", borderRadius: 30, top: 45, flexDirection: "row", justifyContent: "center"}}>
  <TextInput style={{color: "white" , alignSelf: "center", fontSize: 20,}}
   keyboardType="decimal-pad"
   value={hourssnum}
   onFocus={()=>setbtextFix(true)}
   onEndEditing={()=>{ 
    setbtextFix(false);
    if (hourssnum === ""){sethoursnum("0")

    }}}
  onChangeText={(text)=>{
     text = utils.formateHourGame(text)    
     sethoursnum(text);
  }}
  
  ></TextInput>
  <Text style={{color: "white"}}>H</Text>
  </View>

  </View>


  

<View style={{ bottom: 30, alignSelf: "flex-end"}}
  
>
  <Pressable
    onTouchMove={handleTouchMove}
    onTouchEnd={()=>setcansroll(true)}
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

<View style={{bottom: 35, alignSelf: "center"}}>
  <Pressable onPress={() => {setbClickVerif(!bClickVerif)}}>
    {bClickVerif == false ? (
 <icons.VerificGameoff height={125} width={125} fill={"#4b4b4b"}></icons.VerificGameoff>
 
    ):(
 <icons.VerificGame height={125} width={125} ></icons.VerificGame>
    )}
    
  
  </Pressable>
  



  
</View>
   
  






</View>




<View style={{width: 425, height: 600,backgroundColor: "#102855", borderRadius: 30, boxShadow: "0px 4px 10px rgba(0,0,0,0.5)", top : 10}}>


<View>    
    <ScrollView>
   <View style={{backgroundColor:"#072b79b2", height: 240, width: 410, alignSelf: "center", borderRadius: 30, top: 5}}>

     <TextInput style={{color: "white", fontSize: 20}} multiline value={reviewtext} onChangeText={(valor) => {setreviewtext(utils.LimitarTexto(valor)); console.log(reviewtext)}} placeholder="Qual é sua review sobre o jogo">
 
     </TextInput>


  </View>
</ScrollView>


 <View style={{width: 425, height: 80, backgroundColor: "#072b79b2", flexDirection: "row-reverse", gap: 225, marginTop: 5, alignSelf: "center", justifyContent: "center"}}>

 <View style ={{left: 0, alignSelf:"center"}}>
  <Pressable
  onPress={()=> setfavorit(!bfavorit)}>
    {

      bfavorit == false ? (
         <icons.favorite height={60} width={60}></icons.favorite>
      ):(
         <icons.favorite height={60} width={60} fill={"#2B98FF"}></icons.favorite>
      )
    }
 
  </Pressable>

 </View>


 <View style={{ }}>
 <Pressable
 onPress={ ()=> {
  SaveGamefunc();
 }}>
<icons.confirm height={80} width={80}>

</icons.confirm>

 </Pressable>


 </View>




</View>

{
  bDeletebtn == true ? (

<Pressable
onPress={async() => {
  Alert.alert("Jogo Deletado")
  if(screentype == "SearchGameLoad")
  {
  query_request.Deletegame(Number(game?.steam_appid))
  query_request.UpdateStatusDel(percentage === 100 ? 1 : 0,Number(bClickPlan),Number(bClickVerif),Number(bfavorit))
   }else
   {
      query_request.DeletegameCustom(Number(id))
      query_request.UpdateStatusDel(percentage === 100 ? 1 : 0,Number(bClickPlan),Number(bClickVerif),Number(bfavorit))
   }

  }}>
   <View style={{height: 50, width: 50, backgroundColor: "", marginTop: "50%",alignSelf: "flex-end", right: 10}}>
<icons.trashicon height={50} width={50}></icons.trashicon>
   </View>

</Pressable>




  ):(
    <View style={{height: 50, width: 50, backgroundColor: "", marginTop: "50%",alignSelf: "flex-end", right: 10}}></View>
  )
}

{
  bDeletebtn == true ? (

<Pressable
onPress={async() => {

  console.log("Compartilhar")


router.push('/ShareGame')

  }}>
   <View style={{height: 50, width: 50, backgroundColor: "0", marginTop: "0%", left: 20, bottom: 45}}>
<icons.repost height={50} width={50}></icons.repost>
   </View>

</Pressable>




  ):(
    <View style={{height: 50, width: 50, backgroundColor: "red", marginTop: "50%",alignSelf: "flex-end", right: 10}}></View>
  )
}

 </View>

</View>

 
 </View>


      
 </ScrollView>

      </ImageBackground>
    </View>
  );
}