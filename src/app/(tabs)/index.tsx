import { Link } from "expo-router";
import { View, Text } from "react-native";

export default function IndexPage() {
  return (
    <View style={{}}>
      <View style={{ top: 300, width: 55, backgroundColor: "red", justifyContent:"center", alignSelf: "center" }}>
        <Link href="./home">
          <Text>Exemplo</Text>
        </Link>
      </View>
    </View>
  );
}