import { AntDesign, Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Image, Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
  
const MENU_ITEMS = [
  { id: 'orders', label: 'Order History', icon: 'clock' },
  { id: 'favourite', label: 'Favourite', icon: 'heart', link: "/favourites" },
  { id: 'payment', label: 'Payment Methods', icon: 'credit-card' },
  { id: 'notifications', label: 'Notifications', icon: 'bell' },
  { id: 'settings', label: 'Settings', icon: 'settings' },
];

const ProfileScreen = () => {
  const insets = useSafeAreaInsets();
  const router = useRouter()

  const hanleMenuPress = (item) => {
    if (item.link) {
      router.push(item.link);
    }
  };

   

  return (
    <View className="flex-1 bg-bg">
      {/* Header */}
      <SafeAreaView className="px-6 pb-2">
        <View className="flex-row items-center justify-between mt-2">
          <Text className="text-primary text-2xl font-bold">Profile</Text>
          <Pressable className="bg-tint rounded-full p-2.5 active:opacity-70">
            <Feather name="shopping-bag" size={20} color="#C67C4E" />
          </Pressable>
        </View>
      </SafeAreaView>

      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: insets.bottom + 120, paddingHorizontal: 24 }}
      >
        {/* Avatar + name */}
        <View className="items-center mt-4 mb-6">
          <View className="mb-3">
            <Image
              source={{ uri: 'https://i.pravatar.cc/150?img=12' }}
              style={{ width: 90, height: 90, borderRadius: 45 }}
            />
            <Pressable
              className="absolute bottom-0 right-0 bg-primary rounded-full w-7 h-7 items-center justify-center border-2 border-white"
            >
              <Feather name="edit-2" size={12} color="#FFFFFF" />
            </Pressable>
          </View>

          <Text className="text-ink text-xl font-bold mb-1">
            Johnpeter Izuchukwu
          </Text>
          <Text className="text-primary text-sm">
            johnpeter@email.com
          </Text>
        </View>

        {/* Stats row */}
        <View className="flex-row gap-3 mb-6">
          <View className="flex-1 bg-tint rounded-xl items-center py-4">
            <Text className="text-ink/50 text-xs font-semibold uppercase tracking-widest mb-1">
              Orders
            </Text>
            <Text className="text-ink text-2xl font-bold">24</Text>
          </View>
          <View className="flex-1 bg-tint rounded-xl items-center py-4">
            <Text className="text-ink/50 text-xs font-semibold uppercase tracking-widest mb-1">
              Rewards
            </Text>
            <Text className="text-ink text-2xl font-bold">120</Text>
          </View>
        </View>

        {/* Menu list */}
        <View className="bg-white rounded-2xl overflow-hidden border border-muted mb-4">
          {MENU_ITEMS.map((menuItem, index) => (
            <Pressable
              onPress={()=>hanleMenuPress(menuItem) }

              key={menuItem.id}
              className="flex-row items-center px-4 py-4 active:bg-bg"
              style={index < MENU_ITEMS.length - 1 ? {
                borderBottomWidth: 1,
                borderBottomColor: '#E3E3E3',
              } : undefined}
            >
              <View className="bg-tint rounded-full w-9 h-9 items-center justify-center mr-3">
                <Feather name={menuItem.icon as any} size={16} color="#C67C4E" />
              </View>
              <Text className="flex-1 text-ink text-sm font-medium">
                {menuItem.label}
              </Text>
              <Feather name="chevron-right" size={16} color="#9A9A9A" />
            </Pressable>
          ))}
        </View>

        {/* Log Out — separate row */}
        <Pressable className="bg-white rounded-2xl border border-muted flex-row items-center px-4 py-4 mb-6 active:bg-bg">
          <View className="bg-red-50 rounded-full w-9 h-9 items-center justify-center mr-3">
            <AntDesign name="logout" size={16} color="#B3493A" />
          </View>
          <Text className="flex-1 text-red-600 text-sm font-medium">Log Out</Text>
          <Feather name="chevron-right" size={16} color="#9A9A9A" />
        </Pressable>

        {/* Invite a Friend banner */}
        <View className="bg-primary rounded-2xl p-5 overflow-hidden">
          <View className="absolute right-4 bottom-4 opacity-20">
            <AntDesign name="gift" size={80} color="#FFFFFF" />
          </View>
          <Text className="text-white text-lg font-bold mb-1">
            Invite a Friend
          </Text>
          <Text className="text-white/70 text-xs mb-4 leading-5">
            Give $5, get $5. Share the brew love{'\n'}with your inner circle.
          </Text>
          <Pressable className="bg-white rounded-full px-5 py-2.5 self-start active:opacity-80">
            <Text className="text-primary text-sm font-bold">Refer Now</Text>
          </Pressable>
        </View>
      </ScrollView>
    </View>
  );
};

export default ProfileScreen;