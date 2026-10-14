import { View, Text, Pressable, Alert} from 'react-native';
import { Image } from 'expo-image';
import{styles} from '../styles/styles'
import { icons } from "../assets/searchimg";
import {router} from 'expo-router'
import { SteamApi } from "@/api/SteamApi";
import { SteamGame } from '@/api/SteamApi';
import { useState } from 'react';
import { query_request } from '@/database/query_Requst';
import { GameFormat } from '@/class/GameClass';
import * as utils from "../class/utilitys"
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
  plan : boolean;
  timegame: number;
  Endgame?: boolean;
};
export function StatusGame({plan,timegame,Endgame} : StatGame)


{

  const infotimegame = timegame + "H"
if(plan && Endgame)
{
  return <View style={{height: 35 , width: 100, backgroundColor: "transparent", left: 56, flexDirection: "row", gap: 0}}>

<View style={{height:25, width: 35, borderRadius: 5, backgroundColor: "#041438", alignSelf: "center", right: 10}}>
  <Text style={{color: "white", fontSize: 10, alignSelf:"center", top:"25%"}}>{infotimegame}</Text>
</View>
<icons.platina width={25} height={25} fill={"#a2a506"} style={{ alignSelf: "center"}} >
</icons.platina>
<icons.VerificGame  width={40} height={40} style={{ bottom: 2}}>
</icons.VerificGame>
</View>


}

if(plan === false && Endgame === true)
{
 return <View style={{height: 35 , width: 100, backgroundColor: "transparent", left: 56, flexDirection: "row", gap: 0}}>

<View style={{height:25, width: 35, borderRadius: 5, backgroundColor: "#041438", alignSelf: "center", right: 10}}>
  <Text style={{color: "white", fontSize: 10, alignSelf:"center", top:"25%"}}>{infotimegame}</Text>
</View>
<icons.VerificGame  width={40} height={40} style={{ bottom: 2}}>
</icons.VerificGame>
</View>
}



if(plan === true && Endgame === false)
{
 return <View style={{height: 35 , width: 100, backgroundColor: "transparent", left: 56, flexDirection: "row", gap: 0}}>

<View style={{height:25, width: 35, borderRadius: 5, backgroundColor: "#041438", alignSelf: "center", right: 10}}>
  <Text style={{color: "white", fontSize: 10, alignSelf:"center", top:"25%"}}>{infotimegame}</Text>
</View>
<icons.platina width={25} height={25} style={{ alignSelf: "center"}} >
</icons.platina>
</View>
}

if(plan === false && Endgame === false)
{
 return <View style={{height: 35 , width: 100, backgroundColor: "transparent", left: 56, flexDirection: "row", gap: 0}}>

<View style={{height:25, width: 35, borderRadius: 5, backgroundColor: "#041438", alignSelf: "center", right: 10}}>
  <Text style={{color: "white", fontSize: 10, alignSelf:"center", top:"25%"}}>,{infotimegame}</Text>
</View>
</View>
}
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