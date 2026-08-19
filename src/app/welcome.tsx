import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { ImageBackground, Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Welcome() {
    const router = useRouter();

    return (
        <View style={{ flex: 1 }} className="bg-black">
            <ImageBackground
                source={require("../../assets/images/coffee-background.png")}
                style={{ flex: 1 }}
                imageStyle={{ transform: [{ translateY: -150 }] }}
                resizeMode="cover"
            >
                <LinearGradient
                    colors={["transparent", "rgba(0,0,0,0.4)", "#000000"]}
                    locations={[0, 0.4, 0.95]}
                    style={{ flex: 1 }}
                >
                    <SafeAreaView className="flex-1 justify-end px-6 pb-14">
                        <Text className="text-white text-4xl font-bold text-center mb-3 leading-tight">
                            Fall in love with coffee in blissful delight!
                        </Text>
                        <Text className="text-white/70 text-base text-center mb-8">
                            Welcome to our cozy coffee corner, where every cup is a delight for you.
                        </Text>

                        <Pressable
                            className="bg-primary rounded-xl py-5 items-center"
                            onPress={() => router.push("/(auth)/sign-in")}
                        >
                            <Text className="text-white font-semibold text-lg">Get started</Text>
                        </Pressable>
                    </SafeAreaView>
                </LinearGradient>
            </ImageBackground>
        </View>
    );
}