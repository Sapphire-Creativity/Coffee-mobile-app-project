import { AntDesign, FontAwesome } from "@expo/vector-icons";
import { Pressable, View } from "react-native";

const ICONS: Record<string, keyof typeof AntDesign.glyphMap> = {
    index: "home",
    menu: "coffee",
    cart: "shopping-cart",
};

export default function FloatingTabBar({
    state,
    navigation,
}: any) {
    return (
        <View
            style={{
                position: "absolute",
                bottom: 24,
                left: 24,
                right: 24,
                flexDirection: "row",
                backgroundColor: "#1C1C1C",
                borderRadius: 32,
                paddingVertical: 14,
                paddingHorizontal: 18,
                justifyContent: "space-between",
                alignItems: "center",
                shadowColor: "#000",
                shadowOpacity: 0.2,
                shadowRadius: 12,
                shadowOffset: { width: 0, height: 6 },
                elevation: 8,
            }}
        >
            {state.routes.map((route: any, index: number) => {
                const isFocused = state.index === index;
                const isProfile = route.name === "profile";
                const iconName = ICONS[route.name] ?? "question";

                const onPress = () => {
                    const event = navigation.emit({
                        type: "tabPress",
                        target: route.key,
                        canPreventDefault: true,
                    });

                    if (!isFocused && !event.defaultPrevented) {
                        navigation.navigate(route.name);
                    }
                };

                return (
                    <Pressable
                        key={route.key}
                        onPress={onPress}
                        style={{
                            width: 44,
                            height: 44,
                            borderRadius: 22,
                            alignItems: "center",
                            justifyContent: "center",
                            backgroundColor: isFocused ? "#C67C4E" : "transparent",
                        }}
                    >
                        {isProfile ? (
                            <FontAwesome
                                name="user"
                                size={20}
                                color={isFocused ? "#FFFFFF" : "#9A9A9A"}
                            />
                        ) : (
                            <AntDesign
                                name={iconName}
                                size={20}
                                color={isFocused ? "#FFFFFF" : "#9A9A9A"}
                            />
                        )}
                    </Pressable>
                );
            })}
        </View>
    );
}