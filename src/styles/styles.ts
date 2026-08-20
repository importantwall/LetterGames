import { Button } from "expo-router/build/react-navigation"
import { StyleSheet } from "react-native"
 export const styles = StyleSheet.create({
 background: {
    flex: 1,
    width: "100%",
    backgroundColor: "#0E182D",
  },

  container: {
    height: 150,
    backgroundColor: "#181818",
  },

  containerbottom: {
    position: "absolute",
    height: 120,
    width: "100%",
    bottom: 0,
    backgroundColor: "#181818",
  },

  user:
  {
  position: "absolute",
  bottom : 20,
  left : 10 ,
  width: 50,
  height: 50,
  borderRadius: 25,
  backgroundColor: "#d1d1d1",
  },

   ButtomDown:
  {
  position: "absolute",
  bottom : 80,
  width: 50,
  height: 50,
  right : "45%",
  borderRadius: 25,
  backgroundColor: "#e2e2e2",
  },

  Buttonright:
  {
  right : -300,
  
  },

    Buttonleft:
  {
    left : 55,
    bottom : 50
  }
})