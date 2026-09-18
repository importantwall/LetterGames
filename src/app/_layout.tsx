import { View, Text, Pressable} from "react-native";
import { Stack } from "expo-router";
import { query_request } from "@/database/query_Requst";
import { SteamGame } from "@/api/SteamApi";
export default function Layout() {

  return (
    
  
 <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="login" />
    </Stack>
      
    
  )
}