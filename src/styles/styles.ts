import { Button } from "expo-router/build/react-navigation"
import { StyleSheet } from "react-native"
 export const styles = StyleSheet.create({
 background: {
    flex: 1,
    width: "100%",
    backgroundColor: "transparent",
  },

  container: {
    height: 150,
    backgroundColor: "#181818",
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
  width: 50,
  height: 50,
  borderRadius: 25,
  backgroundColor: "#d1d1d1",
  alignSelf : "baseline",
  left: 20,
  top : 70
  },

   ButtomDown:
  {
  width: 50,
  height: 50,
  borderRadius: 25,
  backgroundColor: "#e2e2e2",
  },

  Buttonright:
  {

  },

    Buttonleft:
  {
    
  }
})