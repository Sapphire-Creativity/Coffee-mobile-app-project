import FavouriteCard from '@/components/FavouriteCard';
import { Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useSelector } from 'react-redux';

const Favourites = () => {
    const router = useRouter();
    const insets = useSafeAreaInsets();

    const favouriteItems = useSelector(
        (state: any) => state.favourites.items
    );

    return (
        <View className="bg-bg flex-1">

            {/* Header */}
            <SafeAreaView className="px-6">
                <View className="flex-row items-center mt-2">

                    <Pressable
                        onPress={() => router.back()}
                        className="bg-white rounded-full w-11 h-11 items-center justify-center active:opacity-70"
                        style={{
                            shadowColor: "#000",
                            shadowOffset: { width: 0, height: 2 },
                            shadowOpacity: 0.15,
                            shadowRadius: 6,
                            elevation: 3,
                        }}
                    >
                        <Feather
                            name="arrow-left"
                            size={18}
                            color="#313131"
                        />
                    </Pressable>

                    <Text className="flex-1 text-center text-xl font-bold text-ink mr-11">
                        Favourites
                    </Text>

                </View>
            </SafeAreaView>


            {/* Content */}
            <ScrollView
                className="flex-1 px-6"
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{
                    paddingBottom: insets.bottom + 120,
                    paddingTop: 20,
                    gap: 12,
                    flexGrow: 1,
                }}
            >

                {favouriteItems.length > 0 ? (

                    favouriteItems.map((item: any) => (
                        <FavouriteCard
                            onPress={() => router.push(`/menu/${item.id}`)}
                            key={item.id}
                            item={item}
                        />
                    ))

                ) : (

                    <View className="flex-1 items-center justify-center">
                        <Feather
                            name="heart"
                            size={50}
                            color="#C67C4E"
                        />

                        <Text className="text-ink text-lg font-semibold mt-4">
                            No favourites yet
                        </Text>

                        <Text className="text-gray-400 text-sm mt-2 text-center">
                            Add your favourite coffee items to see them here.
                        </Text>
                    </View>

                )}

            </ScrollView>

        </View>
    );
};

export default Favourites;