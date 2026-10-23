import { View, Text, Pressable, Alert} from 'react-native';
import { Image } from 'expo-image';
import{styles} from '../styles/styles'
import { icons } from "../assets/searchimg";
import {Color, router} from 'expo-router'
import { SteamApi } from "@/api/SteamApi";
import { SteamGame } from '@/api/SteamApi';
import { useState } from 'react';
import { query_request } from '@/database/query_Requst';
import { GameFormat } from '@/class/GameClass';
import * as utils from "../class/utilitys"
import {ImageBackground} from "react-native";
import { useRef } from 'react';
import { captureRef } from 'react-native-view-shot';
import * as Sharing from 'expo-sharing';
import { UserFormat, statobjs } from "@/class/GameClass";
type Gamepar =
{
  game : SteamGameTiny;
};

type GameparNor =
{
  game : GameFormat;
  id : number
};

type GamesPars = 
{
  game : GameFormat[]
  date: string;
}

type Timer = 
{
  
  time: Float;
}
var event: Event | undefined
export function CreateCardTiny({game} : Gamepar)
{



 async function opengame()
{
const val : GameFormat | null = await query_request.GetGamesID(game.id);
let screentype = "SearchGame";
if(val?.idAPI === game.id){screentype = "SearchGameLoad"}
router.push({
  pathname: '/gamePerfil',
  params: { id: game.id,
          screentype : screentype,
          }
});


}

if(!game){return}
  return(
  
    <View style= {{height: 100, width:110, backgroundColor: "#091327", left: 10, paddingTop: 10}}>
      <Pressable onPress={ async ()=>opengame()}>
      <Image source={{uri: game.tiny_image}} style={{height:70, width: 110 }} contentFit="fill"></Image>
      </Pressable>
    </View>

  )
}




 {/*  TODO-> Deixar Parametros para essa função, Progress, statusgames,´platina,time game, data da adição, id buscar ou img */}
export function CreateCard({ game,id }: GameparNor) {

  if (!game.imageUri) {
    game.imageUri = utils.nullimage;
  }

  console.log("Plan esta assim:" + game.plan + "Endgame Ta Assim" + game.complete_Game)
  async function opengameLoad() {
    let screentype = "SearchGame";
    if (game.idAPI == -1) {
      screentype = "SearchGameCustomLoad";
    router.push({
      pathname: "/gamePerfil",
      params: {
        id: game.id,
        screentype: screentype,
      }
    });
    }else{
screentype = "SearchGameLoad"
console.log(game)
    router.push({
      pathname: "/gamePerfil",
      params: {
        id: game.idAPI,
        screentype: screentype,
      }
    });
    }
     
  }
  return (
<View>
       {/*  Verificar se Game vemd e GameCustom para colcoar ferramenta*/}
         {/*  TODO-> Fazer Tipo carte Diferente para Library, if seria utila para aproveitar essa função */}
         <Pressable
         onPress={ async ()=>opengameLoad()}>
 <View  style={styles.CardGame}>





 <View style={{backgroundColor: "transparent", height: 30, width: 185, flexDirection: 'row'}}>





{/* Circulo de % */}
 <ProgressCircle percentage={game.percent_Game} size={35} strokeWidth={5}></ProgressCircle>



  <StatusGame plan ={Boolean(game.plan)} timegame={game.hours} Endgame={Boolean(game.complete_Game)}></StatusGame>

</View>




      <View style={{flex: 1, justifyContent: "center" }}>
 





        <Image source={{uri: game.imageUri}} style={styles.ImageStyle} contentFit="fill">

        </Image>


        
         
      </View>
        <Text style={{color:"white", bottom: 5, alignSelf: "center"}}>{game.nameGame}</Text>
        <View style={{height: 30,   width: 185, flexDirection: "row", justifyContent: "center"}}>
<icons.offstar height={30} width={30} style={{bottom: 5, left: 1}}></icons.offstar>
<icons.offstar height={30} width={30} style={{bottom: 5, left: 1}}></icons.offstar>
<icons.offstar height={30} width={30} style={{bottom: 5, left: 1}}></icons.offstar>
<icons.offstar height={30} width={30} style={{bottom: 5, left: 1}}></icons.offstar>
<icons.offstar height={30} width={30} style={{bottom: 5, left: 1}}></icons.offstar>

<CreateStars Star={game.rating}>
</CreateStars>
        </View>
      
     </View>
     </Pressable>
    </View>
  );
}

import Svg, { Circle } from 'react-native-svg';
import { startTransition } from 'react';
import { SteamGameTiny } from '@/api/SteamApi';
import { Float } from 'react-native/Libraries/Types/CodegenTypes';

type Props = {
  percentage: number;
  size?: number;
  strokeWidth?: number;
};
 {/*  Criação do Circulo de Porcentagem */}
export function ProgressCircle({
  percentage,
  size = 100,
  strokeWidth = 8,
}: Props) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  const progress = Math.min(Math.max(percentage, 0), 100);
  const offset = circumference * (1 - progress / 100);

  return (
    <Svg width={size} height={size}>
      <Circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        stroke="#E5E5E5"
        strokeWidth={strokeWidth}
        fill="none"
      />
      
      <Circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        stroke="#0cac26"
        strokeWidth={strokeWidth}
        fill="none"
        strokeDasharray={circumference}
        strokeDashoffset={offset}
        strokeLinecap="round"
        rotation="-90"
        origin={`${size / 2}, ${size / 2}`}
      />
    </Svg>
  );
}

 {/*  Status de Conquista e finalização do modo historia*/}
type StatGame = {
  plan: number | boolean;
  timegame: number;
  Endgame: number | boolean;
};



type StatGameShare = {
  plan: number | boolean;
  timegame: number;
  Endgame: number | boolean;
  percentage: number;
};


export function StatusGame({ plan, timegame, Endgame }: StatGame) {


  console.log("OLha como plan está:::" + plan)
  const isPlan = plan === true || plan === 1;
  const isEndgame = Endgame === true || Endgame === 1;

  const infotimegame = `${timegame}H`;

  return (
    <View
      style={{
        height: 35,
        width: 100,
        backgroundColor: "transparent",
        left: 56,
        flexDirection: "row",
        gap: 0,
      }}
    >
      <View
        style={{
          height: 25,
          width: 35,
          borderRadius: 5,
          backgroundColor: "#041438",
          alignSelf: "center",
          right: 10,
        }}
      >
        <Text
          style={{
            color: "white",
            fontSize: 10,
            alignSelf: "center",
            top: "25%",
          }}
        >
          {infotimegame}
        </Text>
      </View>

      {isPlan && (
        <icons.platina
          width={25}
          height={25}
          fill={isPlan ? "#a2a506" : "#a2a50600"}
          style={{ alignSelf: "center" }}
        />
      )}

      {isEndgame && (
        <icons.VerificGame
          width={40}
          height={40}
          style={{ bottom: 2 }}
        />
      )}
    </View>
  );
}








export function StatusGameShare({ plan, timegame, Endgame,percentage }: StatGameShare) {


  console.log("OLha como plan está:::" + plan)
  const isPlan = plan === true || plan === 1;
  const isEndgame = Endgame === true || Endgame === 1;

  const infotimegame = `${timegame}H`;

  return (
    <View
      style={{
        height: 35,
        width: 100,
        backgroundColor: "transparent",
        left: 0,
        flexDirection: "row",
        gap: 14,
  
      }}
    >



      <View>
        <View style={{height: 100, width: 100, backgroundColor: "#0F1A36", borderRadius: 30, justifyContent: "center"}}>
        <icons.platina
          width={80}
          height={80}
          fill={isPlan ? "#a2a506" : "#292929"}
          style={{alignSelf: "center"}}
        />
       </View>
       <Text style={{color: "white", alignSelf: "center", fontSize: 15}}>Platina</Text>
        </View>
        

<View>
<View style= {{height: 100, width: 100, backgroundColor: "#0F1A36", borderRadius: 30, justifyContent: "center"}}>
  <View style={{alignSelf: "center"}}>
<ProgressCircle percentage={percentage} size={60} strokeWidth={13}  ></ProgressCircle>
  </View>
<Text style={{color: "white", top: 10, fontSize: 17, alignSelf: "center"}}>{percentage}%</Text>
</View>

<Text style={{color: "white", alignSelf: "center", fontSize: 15}}>Progresso</Text>
</View>
      

    {isEndgame == false ? (
  <View style= {{height: 100, width: 100, backgroundColor: "#0F1A36", borderRadius: 30, right: 5 }}>
        <icons.VerificGameoff
          width={100}
          height={100}
          style={{ bottom: 0 }}
        />
        <Text style={{color: "white", alignSelf: "center", fontSize: 15}}>Modo Historia</Text>
        </View>
 
    ):(
  <View style= {{height: 100, width: 100, backgroundColor: "#0F1A36", borderRadius: 30, right: 5 }}>
        <icons.VerificGame
          width={100}
          height={100}
          style={{ bottom: 0 }}
        />
        <Text style={{color: "white", alignSelf: "center", fontSize: 15}}>Modo Historia</Text>
        </View>
    )}
    
<View
        style={{
          height: 100,
          width: 100,
          borderRadius: 30,
          backgroundColor: "#041438",
          right: 10,
        }}
      >
        <Text
          style={{
            color: "white",
            fontSize: 35,
            alignSelf: "center",
            top: "25%",
          }}
        >
          {infotimegame}
        </Text>
      </View>



    </View>
  );
}










 {/*  Criar  as Estrelas*/}
type Stars = {

  Star: number;

};
export function CreateStars({Star} : Stars)
{
  if (Star > 5 )
  {
    Star = 5;
  }

  if (Star <= 0 )
  {
    return <View style={{position: "absolute", left: 17, flexDirection: "row"}}></View>
  }
  const starsval =[];
  let index = 0;

do{
   index++;
      
  

    if (index > Star  && index - 1 < Star )
    {
     starsval.push(<icons.midstarghome key={index} height={30} width={30} style={{bottom: 5,right: 7}}></icons.midstarghome>)
      
      
    }else{
      starsval.push(<icons.fullstar key={index} height={30} width={30} style={{bottom: 5, left: 1}}></icons.fullstar>)
    }
  
} while (index < Star);




 



  return(
  
    <View style={{position: "absolute", left: 17, flexDirection: "row"}}>
      {starsval}
     </View>
  );

  

}


export function ProgressCircleInterac({
  percentage,
  size = 100,
  strokeWidth = 8,
}: Props) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  const progress = Math.min(Math.max(percentage, 0), 100);
  const offset = circumference * (1 - progress / 100);

  return (
    <Svg width={size} height={size}>
      <Circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        stroke="#E5E5E5"
        strokeWidth={strokeWidth}
        fill="none"
      />
      <Circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        stroke="#0cac26"
        strokeWidth={strokeWidth}
        fill="none"
        strokeDasharray={circumference}
        strokeDashoffset={offset}
        strokeLinecap="round"
        rotation="-90"
        origin={`${size / 2}, ${size / 2}`}
        onPressIn={(event)=> {console.log ("")
        }
}
        >
     </Circle>
    </Svg>
  );



  
}

export function Librarycards({ game, date }: GamesPars) {


 async function opengameLoad(game : GameFormat) {
    let screentype = "SearchGame";
    if (game.idAPI == -1) {
      screentype = "SearchGameCustomLoad";
    router.push({
      pathname: "/gamePerfil",
      params: {
        id: game.id,
        screentype: screentype,
      }
    });
    }else{
screentype = "SearchGameLoad"
    router.push({
      pathname: "/gamePerfil",
      params: {
        id: game.idAPI,
        screentype: screentype,
      }
    });
    }
     
  }


  return (
    <View
      style={{
        width: 430,
        backgroundColor: "",
        justifyContent: "center",
      }}
    >
       <View style={{backgroundColor: "#383838"}}>
<Text style={{ alignSelf: "center", color: "white", fontSize: 20, fontWeight: "bold" }}>
        {game[0].dateaddgame.slice(2)}
      </Text>
       </View>

      

      {game.map((item) => (

        <View
          key={item.id}
          style={{
            width: 400,
            height: 155,
            backgroundColor: "#072b79b2",
            alignSelf: "center",
            marginTop: 10,
            marginBottom: 10,
            flexDirection: "row",
            gap: 15,
          }}
        >



          <View
            style={{
              width: 60,
              height: 60,
              backgroundColor: "#4a4b4a",
              marginTop: 45,
              justifyContent: "center",
              borderRadius: 15
            }}
            >
            
               <Text style={{textAlign: "center", justifyContent: "center", fontSize: 35, color: "white"}}>{item.dateaddgame.slice(0,2)}</Text>
  
             
          </View>




          <View
            style={{
              width: 180,
              height: 100,
              backgroundColor: "#12387e",
              marginTop: 25,
              justifyContent: "center",
              right: 10
            }}
          >
            <Text style={{ fontSize: 12, alignSelf: "center", color: "white" }}>
              {item.nameGame}
            </Text>
          <Pressable
          onPress={()=> {opengameLoad(item)}}
          >

          
            <Image
              source={{ uri: item.imageUri }}
              contentFit="fill"
              style={{
                width: 170,
                height: 79,
                alignSelf: "center",
              }}
            />
            </Pressable>
          </View>

          <View
            style={{
              height: 100,
              width: 120,
              backgroundColor: "",
              alignSelf: "center",
            }}
          >
            
              <View style={{flexDirection: "row", justifyContent: "center", marginRight: 100, top: 25}}>
                <View style={{alignSelf : "center",left: 35}}>
<ProgressCircle percentage={item.percent_Game} size={30} strokeWidth={7} ></ProgressCircle>
                </View>
      
      <StatusGame  plan={Boolean(item.plan)} timegame={item.hours} Endgame={Boolean(item.complete_Game)} ></StatusGame>
              </View>



             <View style={{right: 40, marginTop: 35}}>
              <View style={{flexDirection: "row"}}>
                <icons.offstar height={30} width={30} style={{bottom: 5, left: 18}}></icons.offstar>
                <icons.offstar height={30} width={30} style={{bottom: 5, left: 18}}></icons.offstar>
                <icons.offstar height={30} width={30} style={{bottom: 5, left: 18}}></icons.offstar>
                <icons.offstar height={30} width={30} style={{bottom: 5, left: 18}}></icons.offstar>
                <icons.offstar height={30} width={30} style={{bottom: 5, left: 18}}></icons.offstar>
              </View>
<CreateStars Star={item.rating}></CreateStars>
              </View>
     
          </View>
          



        </View>
      ))}
    </View>
  );
}

export function PopUp({ time }: Timer)
{
  // Fazer Pop como Componente
  return(
  
    <View>

    </View>
  )
}




export function CreateStarsShare({Star} : Stars)
{
  if (Star > 5 )
  {
    Star = 5;
  }

  if (Star <= 0 )
  {
    return <View style={{position: "absolute", left: 17, flexDirection: "row"}}></View>
  }
  const starsval =[];
  let index = 0;

do{
   index++;
      
  

    if (index > Star  && index - 1 < Star )
    {
     starsval.push(<icons.midstarghome key={index} height={80} width={80} style={{bottom: 5,right: 37}}></icons.midstarghome>)
      
      
    }else{
      starsval.push(<icons.fullstar key={index} height={80} width={80} style={{bottom: 5, right: 16}}></icons.fullstar>)
    }
  
} while (index < Star);




 



  return(
  
    <View style={{position: "absolute", left: 17, flexDirection: "row"}}>
      {starsval}
     </View>
  );

  

}

type ExportGameProps = {
  game: GameFormat | null;
};
export function ExportGame( game : ExportGameProps)
{
  const cardRef = useRef<View>(null);
 const [btnshare,setbtnshare] = useState<boolean>(true);


 async function Compartilhar() {
  try {
    setbtnshare(false);

    // Aguarda o componente atualizar antes da captura
    await new Promise<void>(resolve => requestAnimationFrame(() => resolve()));

    if (!cardRef.current) return;

    const uri = await captureRef(cardRef, {
      format: "png",
      quality: 1,
    });

    await Sharing.shareAsync(uri, {
      mimeType: "image/png",
      dialogTitle: "Compartilhar jogo",
    });
  } catch (error) {
    console.error(error);
    Alert.alert("Erro", "Não foi possível compartilhar a imagem.");
  } finally {
    setbtnshare(true);
  }
}






  return(

<View ref={cardRef} style={{flex: 1}} collapsable={false}>
 <ImageBackground source={require("../assets/FundoLetterGames.png")} style={{flex : 1}} resizeMode="cover">

<View style={{flex: 0,backgroundColor: "", width: "auto", height: "25%", justifyContent: "center"}}>

<View style={{height: 100, width: 100,backgroundColor: "green", alignSelf: "center", borderRadius: 50, top: 65}}>
  


  <Image style={{flex: 1, borderRadius: 50}} source={{uri : statobjs.User?.imglocal}}></Image>

</View>





</View>



<View style={{flex: 0,backgroundColor: "", width:250 , height: 250,justifyContent: "center"}}>
 <View style={{backgroundColor: "", width: 417, height: 230,borderRadius: 30, left: 10}}>
  <Image source={{ uri: game.game?.imageUri}} style={{flex: 1, borderRadius: 30}}></Image>

 </View>
</View>

<View style={{flex: 0,backgroundColor: "", width: "auto" , height: "43%"}}>

<Text style={{color: "white",fontSize: 35, left: 10, marginBottom: 10}}>{game.game?.nameGame}</Text>
<View style={{flex: 1, backgroundColor: ""}}>

<StatusGameShare plan={Boolean(game.game?.plan)} Endgame={Boolean(game.game?.complete_Game)} timegame={Number(game.game?.hours)} percentage={Number(game.game?.percent_Game)}></StatusGameShare>


</View>
<View style={{flex: 1, backgroundColor: ""}}>


 <View style={{height: 30,   width: 185, flexDirection: "row", left: 10}}>
<icons.offstar height={80} width={80} style={{bottom: 5, left: 1}}></icons.offstar>
<icons.offstar height={80} width={80} style={{bottom: 5, left: 1}}></icons.offstar>
<icons.offstar height={80} width={80} style={{bottom: 5, left: 1}}></icons.offstar>
<icons.offstar height={80} width={80} style={{bottom: 5, left: 1}}></icons.offstar>
<icons.offstar height={80} width={80} style={{bottom: 5, left: 1}}></icons.offstar>

<CreateStarsShare Star={Number(game.game?.rating)}>
</CreateStarsShare>
        </View>
</View>

{
  btnshare && (
 <Pressable onPress={ async()=>{ console.log("Export"); Compartilhar()}} style={{height: 50, width: 50, alignSelf: "center"}}>
<icons.repost height={70} width={70} style={{right: 15,}}></icons.repost>
 </Pressable>
  )
}


</View>
 </ImageBackground>
</View>

  )
}