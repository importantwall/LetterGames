import { router } from "expo-router";
import { View, Text, Pressable } from "react-native";
import { query_request } from "@/database/query_Requst";

export default function Login() {
  query_request.getDB()
  return (
    <View>
         <View style={{height: 100}}>
            <Text>sssssssssssssssssssssssssss</Text>
         </View>
      <Pressable onPress={() => {router.push("/(tabs)/home" 
       )}}>

 <Text style={{alignSelf : "center"}}>TESTE HOME</Text>
     
       
      </Pressable>
    </View>
  );
}