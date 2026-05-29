import { MaterialIcons } from "@expo/vector-icons";
import { Link } from "expo-router";
import { ScrollView, Text, TextInput, View } from "react-native";
export default function help_support() {
  return (
    <ScrollView className="flex flex-col bg-blue-100 px-6 pt-8">
      {/* Heading */}
      <View className="flex-col gap-y-2">
        <View>
          <Text className="text-3xl font-bold">How can we help?</Text>
          <Text className="text-lg text-gray-600">
            Find answers to your questions about our roadside services.
          </Text>
        </View>
        {/* Search bar */}
        <View className="bg-white rounded-xl px-4 py-2 mt-4">
          <TextInput className="text-lg" placeholder="Search help topics..." />
        </View>
      </View>

      {/* Feature */}
      <View className="bg-orange-600 rounded-2xl p-4 mt-6 flex flex-row justify-between gap-x-2">
        <View className="flex-1">
          <Text className="text-white font-bold text-2xl">
            Stuck on the road?
          </Text>
          <Text className="text-white mt-1">
            Instant assistance for life-threatening or dangerous road
            situations.
          </Text>
        </View>
        <View className="bg-orange-400 h-16 w-16 flex justify-center items-center rounded-full">
          <MaterialIcons name="emergency" size={30} color="white" />
        </View>
      </View>

      {/* Categories */}
      <View className="flex-col mt-8 gap-y-4">
        <View className="flex flex-row justify-between">
          <Text className="text-2xl">Category</Text>
          <Text className="text-blue-600">View All</Text>
        </View>
        <View className="flex flex-row gap-x-2">
          <View className="flex-1 bg-white p-4 rounded-xl shadow">
            <View className="bg-gray-100 w-16 h-16 flex justify-center items-center rounded-xl">
              <MaterialIcons name="tire-repair" size={30} color={"blue"} />
            </View>
            <Text className="font-semibold text-lg">Tire Maintenance</Text>
            <Text className="text-gray-500 mt-1">
              Air pressure, tread life, and emergency repairs.
            </Text>
          </View>
          <View className="flex-1 bg-white p-4 rounded-xl shadow">
            <View className="bg-gray-100 w-16 h-16 flex justify-center items-center rounded-xl">
              <MaterialIcons name="electric-car" size={30} color={"blue"} />
            </View>
            <Text className="font-semibold text-lg">Jumpstart Safety</Text>
            <Text className="text-gray-500 mt-1">
              How to safely jumpstart your vehicle's battery.
            </Text>
          </View>
        </View>
        <Link href={"/"}>
          <View className="bg-white p-4 rounded-xl shadow flex flex-row gap-x-2">
            <View className="bg-gray-100 w-16 h-16 flex justify-center items-center rounded-xl">
              <MaterialIcons
                name="account-balance-wallet"
                size={30}
                color={"blue"}
              />
            </View>
            <View className="flex-1">
              <Text className="font-semibold text-lg">Billing & Payments</Text>
              <Text className="text-gray-500">
                Manage invoices, payment methods, and refund requests.
              </Text>
            </View>
            <View className="w-16 h-16 flex justify-center items-center rounded-xl">
              <MaterialIcons
                name="arrow-forward-ios"
                size={30}
                color={"blue"}
              />
            </View>
          </View>
        </Link>
      </View>

      {/* Support */}
      <Text className="mt-6 font-bold">Live Support</Text>

      <View className="bg-gray-50 p-4 rounded-xl mt-3 flex flex-row">
        <View className="bg-gray-100 w-16 h-16 flex justify-center items-center rounded-xl">
          <MaterialIcons name="forum" size={30} color={"blue"} />
        </View>
        <View className="flex-1">
          <Text className="font-semibold">Chat with an Expert</Text>
          <Text className="text-gray-500 text-xs">
            Typical response time: 2 mins
          </Text>
        </View>
      </View>

      <View className="bg-gray-50 p-4 rounded-xl mt-3 flex flex-row">
        <View className="bg-gray-100 w-16 h-16 flex justify-center items-center rounded-xl">
          <MaterialIcons name="phone" size={30} color={"blue"} />
        </View>
        <View>
          <Text className="font-semibold">Call 24/7 Helpline</Text>
          <Text className="text-gray-500 text-xs">
            Always available for urgent inquiries.
          </Text>
        </View>
      </View>
      <View className="h-10"/>
    </ScrollView>
  );
}
