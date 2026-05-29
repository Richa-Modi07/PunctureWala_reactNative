import {
  Ionicons,
  MaterialCommunityIcons,
  MaterialIcons,
  Octicons,
} from "@expo/vector-icons";
import { Pressable, ScrollView, Text, View } from "react-native";
import colors from "tailwindcss/colors";
export default function SecureCommunicationScreen() {
  return (
    <ScrollView className="flex-1 bg-blue-50 px-6 pt-6 ">
      <View className="items-center mt-4">
        <View className="flex flex-row gap-x-2 items-center bg-blue-100 px-4 py-2 rounded-full">
          <MaterialIcons name="verified" size={24} color={colors.blue[600]} />
          <Text className="text-blue-600 text-sm font-semibold">
            PRIVACY SHIELD ACTIVE
          </Text>
        </View>
      </View>

      <Text className="text-center text-3xl font-bold mt-4">
        Secure Communication
      </Text>

      <Text className="text-center text-gray-500 mt-2 text-sm px-6">
        Neither you nor the mechanic will see each other's real phone numbers.
        Your privacy is our priority.
      </Text>

      <View className="bg-white rounded-xl mt-6 py-6  px-8">
        <View className="flex-row justify-evenly items-center my-8">
          <View className="items-center">
            <View className="bg-blue-50 p-4 rounded-xl shadow-lg">
              <Ionicons
                name="person-outline"
                size={24}
                color={colors.blue[600]}
              />
            </View>
            <Text className="text-xs mt-2 text-gray-500">YOU</Text>
          </View>

          <View className="items-center">
            <View className="bg-blue-600 p-5 rounded-full shadow-lg">
              <MaterialIcons name="lock" size={28} color="white" />
            </View>
            <Text className="text-xs mt-2 text-blue-600 font-semibold">
              PRIVATE SERVER
            </Text>
          </View>

          <View className="items-center">
            <View className="bg-blue-50 p-4 rounded-xl shadow-lg">
              <Ionicons name="people-outline" size={24} />
            </View>
            <Text className="text-xs mt-2 text-gray-500">MECHANIC</Text>
          </View>
        </View>

        <View className="mt-4 gap-y-6">
          <View className="bg-gray-100 py-4 px-6 rounded-2xl shadow flex-row gap-x-3">
            <MaterialCommunityIcons
              name="shield-account-outline"
              size={24}
              color={colors.blue[600]}
            />
            <View className="flex-1 flex-col">
              <Text className="text-xl">Identity Masking</Text>
              <Text className="text-gray-600">
                Virtual numbers replace your personal contact details during
                every call.
              </Text>
            </View>
          </View>

          <View className="bg-gray-100 py-4 px-6 rounded-2xl shadow flex-row gap-x-3">
            <MaterialIcons name="chat" size={24} color={colors.blue[600]} />
            <View className="flex-1 flex-col">
              <Text className="text-xl">Secure Chats</Text>
              <Text className="text-gray-600">
                Chats are encrypted and only accessible during the service
                window.
              </Text>
            </View>
          </View>
        </View>
      </View>

      <View className="bg-gray-200 p-6 rounded-2xl shadow mt-12 flex-row items-center gap-x-3">
        <View className="bg-white p-4 rounded-full">
          <Octicons name="shield-lock" size={24} color={colors.blue[600]} />
        </View>
        <Text className="text-gray-600 flex-1 text-base">
          Full end-to-end encryption on all messaging and data exchange.
        </Text>
      </View>

      <View className="bg-gray-200 p-6 rounded-2xl mt-6 items-center flex-col justify-center">
        <Octicons name="shield" size={24} color={colors.blue[600]} />
        <Text className="text-gray-600 text-sm font-semibold mt-2">
          PRIVACY CENTER
        </Text>
      </View>

      <Pressable className="bg-blue-600 py-4 rounded-full mt-6 flex-row justify-center items-center gap-x-2 shadow-lg">
        <Ionicons name="call-outline" size={20} color="white" />
        <Text className="text-white font-semibold text-lg">Masked Call</Text>
      </Pressable>

      <Pressable className="border border-blue-500 py-4 rounded-full mt-6 flex-row justify-center items-center gap-x-2">
        <Ionicons
          name="chatbubble-outline"
          size={20}
          color={colors.blue[600]}
        />
        <Text className="text-blue-600 font-semibold text-lg">
          Start Secure Chat
        </Text>
      </Pressable>

      <View className="h-10" />
    </ScrollView>
  );
}
