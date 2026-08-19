import { AntDesign } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { ImageBackground, Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function SignInScreen() {

    const router = useRouter();

    return (
        <View style={{ flex: 1 }} className="bg-black">
            <ImageBackground
                source={require("../../../assets/images/coffee-background-2.jpg")}
                style={{ flex: 1 }}
                resizeMode="cover"
            >
                <LinearGradient
                    colors={["transparent", "rgba(0,0,0,0.5)", "#000000"]}
                    locations={[0, 0.5, 0.8]}
                    style={{ flex: 1 }}
                >
                    <SafeAreaView className="flex-1 justify-center px-6">
                        {/* Heading */}
                        <View className="items-center mb-12">
                            <Text className="text-white text-3xl font-bold mb-2 text-center">
                                Welcome back
                            </Text>
                            <Text className="text-white/60 text-base text-center">
                                Sign in to order your favorite coffee
                            </Text>
                        </View>

                        {/* Social buttons */}
                        <View className="gap-3">
                            <Pressable
                                onPress={() => router.push("/(tabs)")}

                                className="flex-row items-center justify-center bg-white rounded-md py-6 gap-3 active:opacity-70">
                                <AntDesign name="google" size={20} color="#313131" />
                                <Text className="text-ink font-semibold text-lg">
                                    Continue with Google
                                </Text>
                            </Pressable>

                            <Pressable className="flex-row items-center justify-center bg-white/10 border border-white/30 rounded-md py-6 gap-3 active:bg-primary">
                                <AntDesign name="apple" size={20} color="#FFFFFF" />
                                <Text className="text-white font-semibold text-lg">
                                    Continue with Apple
                                </Text>
                            </Pressable>
                        </View>
                    </SafeAreaView>

                    {/* Footer */}
                    <View className="items-center px-6 pb-10">
                        <Text className="text-white/40 text-xs text-center">
                            By continuing, you agree to our Terms of Service and Privacy Policy
                        </Text>
                    </View>
                </LinearGradient>
            </ImageBackground>
        </View>
    );
}