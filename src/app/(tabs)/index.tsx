import { View, Text, Image, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { user } from "@/src/data";
import { Feather } from "@expo/vector-icons";
import { useState } from "react";

export default function HomeScreen() {
  const [selectedPriority, setSelectedPriority] = useState<"high" | "medium" | "low">("high");

  const pressOnPriority = (selectPri: "high" | "medium" | "low") => {
    setSelectedPriority(selectPri)
  }

  return (
    <SafeAreaView className="flex-1 px-4">
      <View className="flex-row justify-between items-center">
        <View className="flex-row items-center gap-4">
          <Image
            source={{ uri: user.profilePicture }}
            className="w-16 h-16 rounded-xl"
          />
          <View>
            <Text className="dark:text-white text-2xl font-bold">{user.name}</Text>
            <Text className="dark:text-white text-xl">{user.occupation}</Text>
          </View>
        </View>

        <View className="flex-row items-center gap-2 bg-[#4142acee] rounded-xl p-2">
          <Feather name="bell" size={24} color={'white'} />
        </View>
      </View>

      <View className="mt-4 bg-[#303030] rounded-xl p-2 flex-row justify-between items-center">
        <TouchableOpacity onPress={() => pressOnPriority("high")} className={`w-1/3 py-2 ${selectedPriority === "high" ? "bg-[#7678ed] rounded-lg" : "bg-transparent"}`}>
          <Text className="dark:text-white text-lg font-bold text-center">High</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => pressOnPriority("medium")} className={`w-1/3 py-2 ${selectedPriority === "medium" ? "bg-[#7678ed] rounded-lg" : "bg-transparent"}`}>
          <Text className="dark:text-white text-lg font-bold text-center">Medium</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => pressOnPriority("low")} className={`w-1/3 py-2 ${selectedPriority === "low" ? "bg-[#7678ed] rounded-lg" : "bg-transparent"}`}>
          <Text className="dark:text-white text-lg font-bold text-center">Low</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
