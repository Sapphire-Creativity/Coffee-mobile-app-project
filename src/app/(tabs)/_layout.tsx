import { Tabs } from "expo-router";
import FloatingTabBar from "../../components/FloatingTabBar";

export default function TabsLayout() {
    return (
        <Tabs
            tabBar={(props) => <FloatingTabBar {...props} />}
            screenOptions={{
                headerShown: false,
            }}
        >
            <Tabs.Screen name="index" options={{ title: "Home" }} />
            <Tabs.Screen name="menu" options={{ title: "Menu" }} />
            <Tabs.Screen name="cart" options={{ title: "Cart" }} />
            <Tabs.Screen name="user" options={{ title: "Profile" }} />
        </Tabs>
    );
}