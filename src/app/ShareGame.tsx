import { comp } from "@/componentes";
import { View } from "react-native";
import { ShareGameCache } from "@/class/GameClass";
export default function ShareGame() {
  if (!ShareGameCache.game) {
    return null;
  }

  return (
    <comp.ExportGame game={ShareGameCache.game} />
  );
}