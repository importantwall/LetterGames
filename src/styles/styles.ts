import { Button } from "expo-router/build/react-navigation"
import { StyleSheet,View } from "react-native"
 export const styles = StyleSheet.create({
 background: {
    flex: 1,
    width: "100%",
    backgroundColor: "transparent",
  },

  container: {
    height: 150,
    backgroundColor: "#000000",
  },

  containerbottom: {
    height: 120,
    width: "100%",
    bottom: 0,
    backgroundColor: "#181818",
    flexDirection : "row",
    gap:80 ,
    
    justifyContent : "center"
  },

  user:
  {
  width: 60,
  height: 60,
  borderRadius: 35,
  backgroundColor: "#d1d1d1",
  alignSelf : "center",
  },

   ButtomDown:
  {
  width: 45,
  height: 45,
  bottom: 5,
  borderRadius: 25,
  backgroundColor: "#e2e2e2",
  justifyContent: "center",
  alignSelf: "center"
  },

  letterStyle:
  {
    backgroundColor: "#07132e",

    width: 80,
  },
  letterStyleoff:
  {
    backgroundColor: "#142447",

    width: 80,
  },
  Buttonright:
  {

  },

    CardGame:
  {
    color: "red",
    backgroundColor: "#142447",
    height: 260,
    width: 185,
    left: 15,
    top: 15,
    alignSelf: "center"
  },

  ImageStyle:
  {
    backgroundColor: "red",
    height: 190,
    width: 170,
    alignSelf: "center",
    position: "absolute",
    top: 5
  
  }
})
