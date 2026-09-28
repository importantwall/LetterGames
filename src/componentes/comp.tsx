import { View, Text, Pressable} from 'react-native';
import { Image } from 'expo-image';
import{styles} from '../styles/styles'
import { icons } from "../assets/searchimg";
import {router} from 'expo-router'
import { SteamApi } from "@/api/SteamApi";
import { SteamGame } from '@/api/SteamApi';
import { useState } from 'react';
type Gamepar =
{
  game : SteamGameTiny;
};
var event: Event | undefined
export function CreateCardTiny({game} : Gamepar)
{



function opengame()
{
  

router.push({
  pathname: '/gamePerfil',
  params: { id: game.id }
});


}

if(!game){return}
  return(
  
    <View style= {{height: 100, width:110, backgroundColor: "#091327", left: 10, paddingTop: 10}}>
      <Pressable onPress={opengame}>
      <Image source={{uri: game.tiny_image}} style={{height:70, width: 110 }} contentFit="fill"></Image>
      </Pressable>
    </View>

  )
}




 {/*  TODO-> Deixar Parametros para essa função, Progress, statusgames,´platina,time game, data da adição, id buscar ou img */}
export function CreateCard() {
  return (
    <View>
       {/*  Template Carta Principal */}
         {/*  TODO-> Fazer Tipo carte Diferente para Library, if seria utila para aproveitar essa função */}
     <View  style={styles.CardGame}>





<View style={{backgroundColor: "transparent", height: 30, width: 185, flexDirection: 'row'}}>





{/* Circulo de % */}
 <ProgressCircle percentage={75} size={35} strokeWidth={5}></ProgressCircle>



  <StatusGame plan ={true} timegame={256} Endgame={true}></StatusGame>

</View>




      <View style={{flex: 1, justifyContent: "center" }}>
 





        <Image source={{uri: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/952060/header.jpg?t=1780362329"}} style={styles.ImageStyle} contentFit="fill">

        </Image>


        
         
      </View>
        
        <View style={{height: 30,   width: 185, flexDirection: "row", justifyContent: "center"}}>
<icons.offstar height={30} width={30} style={{bottom: 5, left: 1}}></icons.offstar>
<icons.offstar height={30} width={30} style={{bottom: 5, left: 1}}></icons.offstar>
<icons.offstar height={30} width={30} style={{bottom: 5, left: 1}}></icons.offstar>
<icons.offstar height={30} width={30} style={{bottom: 5, left: 1}}></icons.offstar>
<icons.offstar height={30} width={30} style={{bottom: 5, left: 1}}></icons.offstar>

<CreateStars Star={4.5}>
</CreateStars>
        </View>
      
     </View>
    </View>
  );
}

import Svg, { Circle } from 'react-native-svg';
import { startTransition } from 'react';
import { SteamGameTiny } from '@/api/SteamApi';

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
<icons.platina width={25} height={25} style={{ alignSelf: "center"}} >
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


