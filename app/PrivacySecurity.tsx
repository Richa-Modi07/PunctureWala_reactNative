import { MaterialIcons } from "@expo/vector-icons";
import Feather from "@expo/vector-icons/Feather";
import { Link } from "expo-router";
import { useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import colors from "tailwindcss/colors";

export default function PrivacySecuritySettings() {
  const [LocationSharing, setLocationSharing] = useState("Off");
  const [maskingNumber, setMaskingNumber] = useState(false);
  const [biometricLock, setBiometricLock] = useState(false);

  return (
    <ScrollView className="flex flex-col bg-blue-50 px-6 py-8">
      {/* Security Health */}
      <View className="bg-white rounded-2xl flex flex-col gap-y-6 p-6">
        <View className="border h-16 w-16 mx-auto"></View>
        <View>
          <Text className="text-3xl font-semibold">Security Health: Good</Text>
          <Text className="text-gray-500 text-lg">
            Your account is well protected, but we found 2 optimizations to
            reach maximum security level.
          </Text>
        </View>
        <View>
          <Pressable className="rounded-full bg-blue-500 py-2 px-6 w-44">
            <Text className="text-lg font-semibold text-white">
              Run Full Scan
            </Text>
          </Pressable>
        </View>
      </View>

      {/* Quick Stats */}
      <View className="bg-gray-100 rounded-2xl flex flex-col gap-y-3 p-4 mt-8">
        <Text className="text-2xl font-semibold">Quick Stats</Text>
        <View className="flex flex-row justify-between items-center ">
          <Text className="text-gray-500 text-lg">Active Sessions</Text>
          <Text className="bg-white rounded-lg p-2 font-semibold">3</Text>
        </View>
        <View className="flex flex-row justify-between items-center">
          <Text className="text-gray-500 text-lg">2aA Status</Text>
          <Text className="rounded-full uppercase bg-orange-300 text-orange-800 p-2 font-semibold">
            action Required
          </Text>
        </View>
        <View className="flex flex-row justify-between items-center">
          <Text className="text-gray-500 text-lg">Identity Status</Text>
          <Text className="bg-blue-200 text-blue-600 rounded-full uppercase p-2 font-semibold">
            verified
          </Text>
        </View>
        <Link href={"/"} className="border-t border-gray-200 py-4">
          <View className="flex flex-row gap-x-2 items-center">
            <Text className="uppercase text-lg text-blue-600 font-semibold">
              View Log History
            </Text>
            <MaterialIcons
              name="arrow-forward"
              size={20}
              color={colors.blue[600]}
            />
          </View>
        </Link>
      </View>

      {/* Privacy Control */}
      <View className="flex flex-col gap-y-4 mt-8">
        <View className="flex flex-row gap-x-2 items-center">
          <Feather name="eye" size={24} color={colors.blue[600]} />
          <Text className="text-2xl font-semibold">Privacy Control</Text>
        </View>
        {/* location sharing */}
        <View className="bg-white flex flex-col px-6 rounded-2xl">
          <View className="flex flex-col gap-y-4 py-8">
            <View className="flex flex-row justify-between items-center">
              <Text className="text-xl font-semibold">Location Sharing</Text>
              <Text className="text-blue-600 bg-blue-200 font-semibold px-2 py-1 rounded-xl">
                {LocationSharing}
              </Text>
            </View>
            <Text className="text-gray-500">
              Mechanics only see your precise location during an active rescue
              request.
            </Text>
            <View className="bg-gray-200 rounded-2xl flex flex-row justify-evenly py-2 ">
              {["Off", "While Using", "Always"].map((option) => {
                const isActive = option === LocationSharing;
                return (
                  <Pressable
                    key={option}
                    onPress={() => setLocationSharing(option)}
                    className={`px-4 py-2 rounded-xl ${isActive ? "bg-white" : "bg-transparent"}`}
                  >
                    <Text
                      className={`font-semibold ${isActive ? "text-blue-600" : "text-gray-700"}`}
                    >
                      {option.toUpperCase()}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </View>
          <View className="border-t border-gray-300 py-8">
            <Text className="text-xl font-semibold">Number Masking</Text>
            <View className="flex-row justify-between">
              <Text className="flex-1 text-lg text-gray-600">
                Calls to mechanics are routed through a private relay.
              </Text>
              <Pressable onPress={() => setMaskingNumber((prev) => !prev)}>
                <View
                  className={`rounded-full w-20 h-10 p-1 flex-row ${maskingNumber ? "bg-blue-600 justify-end" : "bg-gray-400 justify-start"} `}
                >
                  <View className="bg-white h-8 w-8 rounded-full "></View>
                </View>
              </Pressable>
            </View>
          </View>
        </View>
      </View>

      {/* Access Security */}
      <View className="flex flex-col gap-y-4 mt-8">
        <View className="flex flex-row gap-x-2 items-center">
          <MaterialIcons name="lock" size={30} color={colors.blue[600]} />
          <Text className="text-2xl font-semibold">Access Security</Text>
        </View>
        <View className="bg-white flex flex-col rounded-2xl px-6 ">
          {/* Biometric Lock */}
          <View className="flex-row py-8 border-b border-gray-300 justify-between items-center">
            <View className="bg-blue-100 rounded-xl p-2 ">
              <MaterialIcons
                name="fingerprint"
                size={30}
                color={colors.blue[600]}
              />
            </View>
            <View className="">
              <Text className="font-semibold text-xl">Biometric Lock</Text>
              <Text className="text-gray-500">Require face ID to open app</Text>
            </View>
            <Pressable onPress={() => setBiometricLock((prev) => !prev)}>
              <View
                className={`rounded-full w-20 h-10 p-1 flex-row ${biometricLock ? "bg-blue-600 justify-end" : "bg-gray-400 justify-start"} `}
              >
                <View className="bg-white h-8 w-8 rounded-full "></View>
              </View>
            </Pressable>
          </View>
          {/* Two-Factor  */}
          <View className="flex-row py-8 justify-between items-center">
            <View className="bg-orange-100 rounded-xl p-2">
              <MaterialIcons
                name="vibration"
                size={30}
                color={colors.orange[600]}
              />
            </View>
            <View className="">
              <Text className="font-semibold text-xl">Two-Factor (2FA)</Text>
              <Text className="text-orange-500 font-semibold">
                Verification code via SMS/Email
              </Text>
            </View>
            <Pressable className="">
              <Text className="font-semibold bg-gray-200 p-2 rounded-xl">
                Setup
              </Text>
            </Pressable>
          </View>
        </View>
      </View>

      {/* Active Sessions */}
      <View className="flex flex-col gap-y-4 mt-8 mb-44">
        <View className="flex flex-row gap-x-2 items-center">
          <MaterialIcons name="devices" size={30} color={colors.blue[600]} />
          <Text className="text-2xl font-semibold">Active Sessions</Text>
        </View>

        <View className="bg-white flex-col gap-y-6 px-6 py-8 rounded-2xl ">
          <DeviceItem
            name="iPhone 15 Pro (This Device)"
            subtitle="Active now • London, UK"
            icon="phone-iphone"
            isCurrent
          />

          <DeviceItem
            name='MacBook Pro 14"'
            subtitle="Last active 2 hours ago • Safari Browser"
            icon="laptop-mac"
          />

          <DeviceItem
            name="iPad Air"
            subtitle="Last active Aug 12 • App version 2.4.1"
            icon="tablet-mac"
          />

          {/* Logout All Button */}
          <Pressable className="mt-6 border border-dashed border-gray-600 rounded-2xl py-4 items-center">
            <Text className="text-gray-400 font-semibold">
              Log Out From All Other Devices
            </Text>
          </Pressable>
        </View>
      </View>
    </ScrollView>
  );
}

type DeviceItemProps = {
  name: string;
  subtitle: string;
  isCurrent?: boolean;
  icon: "phone-iphone" | "laptop-mac" | "tablet-mac";
};

function DeviceItem({ name, subtitle, isCurrent, icon }: DeviceItemProps) {
  return (
    <View className="flex-row items-center justify-between py-4 ">
      {/* Left Section */}
      <View className="flex-row items-center gap-x-2">
        <View className="bg-gray-100 p-2 rounded-xl">
          <MaterialIcons name={icon} size={30} color={colors.gray[500]} />
        </View>

        <View className="flex-1 max-w-40">
          <Text className="text-lg font-semibold text-gray-800">{name}</Text>
          <Text className="text-sm text-gray-500">{subtitle}</Text>
        </View>
        {isCurrent ? (
          <Text className="text-xs flex-1 font-semibold text-gray-400 tracking-wider">
            CURRENT DEVICE
          </Text>
        ) : (
          <Pressable className="bg-gray-100 px-4 py-2 rounded-xl">
            <Text className="text-red-600 font-semibold">Log Out</Text>
          </Pressable>
        )}
      </View>
    </View>
  );
}
