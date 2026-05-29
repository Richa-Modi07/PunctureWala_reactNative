import { FirebaseRecaptchaVerifierModal } from "expo-firebase-recaptcha";
import { PhoneAuthProvider, signInWithCredential } from "firebase/auth";
import React, { useRef, useState } from "react";
import {
  Alert,
  Image,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { auth } from "../firebase.config";

export default function Login() {
  const recaptchaVerifier = useRef<FirebaseRecaptchaVerifierModal>(null);

  const [phone, setPhone] = useState<string>("");
  const [otp, setOtp] = useState<string>("");
  const [verificationId, setVerificationId] = useState<string | null>(null);

  const sendOtp = async () => {
    try {
      if (!phone) {
        Alert.alert("Enter Phone Number");
        return;
      }

      if (!recaptchaVerifier.current) {
        console.log("recaptcha not ready");
        return;
      }

      const provider = new PhoneAuthProvider(auth);

      const verId = await provider.verifyPhoneNumber(
        phone,
        recaptchaVerifier.current,
      );

      setVerificationId(verId);
      console.log(" OTP Sent:", verId);
    } catch (error: any) {
      console.log("OTP error: ", error.message);
    }
  };

  const verifyOtp = async () => {
    try {
      if (!verificationId) {
        console.log("❌ No verificationId");
        return;
      }

      const credential = PhoneAuthProvider.credential(verificationId, otp);

      const userCredential = await signInWithCredential(auth, credential);

      console.log("Login Success:", userCredential.user.phoneNumber);
    } catch (error: any) {
      console.error("OTP Verify Failed:", error.message);
    }
  };

  return (
    <View className="flex flex-col bg-blue-100 min-h-screen-safe">
      <FirebaseRecaptchaVerifierModal
        ref={recaptchaVerifier}
        firebaseConfig={auth.app.options}
      />
      <View className="flex-row justify-between items-center bg-white py-5 px-8">
        <Text className="text-2xl font-bold text-blue-600">Puncture Wala</Text>

        <TouchableOpacity className="bg-orange-800 px-8 py-2 rounded-full">
          <Text className="text-lg text-white">SOS HELP</Text>
        </TouchableOpacity>
      </View>

      <View className="flex flex-col p-8 items-center">
        {/* Logo */}
        <View className="bg-white p-6 rounded-2xl shadow">
          <Image
            source={require("../assets/images/icon.png")}
            className="w-32 h-32 bg-gray-100"
          />
        </View>

        {/* Title */}
        <Text className="text-5xl font-bold text-center mt-6">
          Stranded on the <Text className="text-blue-600">Road ?</Text>
        </Text>

        <Text className="text-gray-600 text-xl text-center mt-2">
          Get expert assistance in minutes. Professional mechanics at your
          fingertips.
        </Text>

        {/* Card */}
        <View className="bg-white w-full rounded-2xl p-8 mt-8 shadow">
          <Text className="text-gray-600 text-lg mb-2">PHONE NUMBER</Text>

          <TextInput
            placeholder="+91 XXXXXXXXXX"
            keyboardType="phone-pad"
            className="bg-gray-100 rounded-lg p-4 mb-4"
            value={phone}
            onChangeText={setPhone}
          />

          {!verificationId && (
            <TouchableOpacity
              className="bg-blue-600 py-3 rounded-full"
              onPress={sendOtp}
            >
              <Text className="text-white text-lg text-center font-semibold">
                Send OTP
              </Text>
            </TouchableOpacity>
          )}

          {verificationId && (
            <>
              <TextInput
                placeholder="Enter OTP"
                keyboardType="number-pad"
                value={otp}
                onChangeText={setOtp}
                className="bg-gray-100 rounded-lg p-4 mt-4"
              />

              <TouchableOpacity
                className="bg-green-600 py-3 rounded-full mt-4"
                onPress={verifyOtp}
              >
                <Text className="text-white text-lg text-center font-semibold">
                  Verify OTP
                </Text>
              </TouchableOpacity>
            </>
          )}

          <Text className="text-md text-gray-500 text-center mt-4">
            By continuing, you agree to our{" "}
            <Text className="text-blue-600 underline">Terms of Service</Text>
          </Text>
        </View>

        {/* Features */}
        <View className="flex-row justify-around mt-8 w-full">
          <View className="items-center">
            <Text className="text-md text-gray-600">15-Min Arrival</Text>
          </View>

          <View className="items-center">
            <Text className="text-md text-gray-600">Verified Mechanics</Text>
          </View>
        </View>
      </View>
    </View>
  );
}
