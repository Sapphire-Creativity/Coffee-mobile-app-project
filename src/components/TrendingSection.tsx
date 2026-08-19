import { getPopularItems } from '@/assets/mockdata';
import { AntDesign, Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useRef } from 'react';
import { Animated, Dimensions, Image, Pressable, Text, View } from 'react-native';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const CARD_WIDTH = SCREEN_WIDTH * 0.76;
const CARD_HEIGHT = 320;
const CARD_SPACING = 16;
const ITEM_WIDTH = CARD_WIDTH + CARD_SPACING;
const SIDE_PADDING = (SCREEN_WIDTH - CARD_WIDTH) / 2;

const trendingItems = getPopularItems().slice(0, 6);

export default function TrendingSection() {
  const router = useRouter();
  const scrollX = useRef(new Animated.Value(0)).current;

  return (
    <View>
      {/* Section header */}
      <View className="flex-row items-center justify-between px-6 mb-3">
        <View className="flex-row items-center gap-2">
          <View className="bg-primary rounded-full w-7 h-7 items-center justify-center">
            <Feather name="trending-up" size={14} color="#FFFFFF" />
          </View>
          <Text className="text-ink text-lg font-bold">Trending Now</Text>
        </View>
        <Text className="text-ink/30 text-xs font-medium">Swipe →</Text>
      </View>

      <Animated.FlatList
        data={trendingItems}
        keyExtractor={(item) => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        snapToInterval={ITEM_WIDTH}
        decelerationRate="fast"
        bounces
        overScrollMode="always"
        contentContainerStyle={{ paddingHorizontal: SIDE_PADDING }}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { x: scrollX } } }],
          { useNativeDriver: true }
        )}
        scrollEventThrottle={16}
        getItemLayout={(_, index) => ({
          length: ITEM_WIDTH,
          offset: ITEM_WIDTH * index,
          index,
        })}
        renderItem={({ item, index }) => {
          const inputRange = [
            (index - 1) * ITEM_WIDTH,
            index * ITEM_WIDTH,
            (index + 1) * ITEM_WIDTH,
          ];

          const scale = scrollX.interpolate({
            inputRange,
            outputRange: [0.88, 1, 0.88],
            extrapolate: 'clamp',
          });

          const opacity = scrollX.interpolate({
            inputRange,
            outputRange: [0.5, 1, 0.5],
            extrapolate: 'clamp',
          });

          const translateY = scrollX.interpolate({
            inputRange,
            outputRange: [16, 0, 16],
            extrapolate: 'clamp',
          });

          return (
            <Animated.View
              style={{
                width: CARD_WIDTH,
                height: CARD_HEIGHT,
                marginRight: CARD_SPACING,
                transform: [{ scale }, { translateY }],
                opacity,
              }}
            >
              <Pressable
                onPress={() => router.push(`/menu/${item.id}`)}
                className="flex-1 rounded-3xl overflow-hidden"
                style={{
                  shadowColor: '#000',
                  shadowOffset: { width: 0, height: 8 },
                  shadowOpacity: 0.2,
                  shadowRadius: 16,
                  elevation: 8,
                }}
              >
                <Image
                  source={{ uri: item.image }}
                  style={{ width: '100%', height: '100%' }}
                  resizeMode="cover"
                />

                <View
                  className="absolute bottom-0 left-0 right-0"
                  style={{ height: '60%', backgroundColor: 'rgba(0,0,0,0.35)' }}
                />
                <View
                  className="absolute bottom-0 left-0 right-0"
                  style={{ height: '30%', backgroundColor: 'rgba(0,0,0,0.25)' }}
                />

                {/* Rank badge */}
                <View className="absolute top-4 left-4 bg-white/90 rounded-full w-9 h-9 items-center justify-center">
                  <Text className="text-primary font-extrabold text-sm">
                    #{index + 1}
                  </Text>
                </View>

                {/* Rating badge */}
                <View className="absolute top-4 right-4 bg-black/50 rounded-full px-2.5 py-1 flex-row items-center gap-1">
                  <AntDesign name="star" size={11} color="#FFC542" />
                  <Text className="text-white text-xs font-bold">{item.rating}</Text>
                </View>

                {/* Content */}
                <View className="absolute bottom-0 left-0 right-0 p-5">
                  <Text className="text-white text-xl font-bold mb-0.5" numberOfLines={1}>
                    {item.name}
                  </Text>
                  <Text className="text-white/70 text-xs mb-2" numberOfLines={1}>
                    {item.subtitle}
                  </Text>
                  <View className="flex-row flex-wrap gap-1.5 mb-3">
                    {item.tags.slice(0, 2).map((tag) => (
                      <View key={tag} className="bg-white/20 rounded-full px-2.5 py-1">
                        <Text className="text-white text-[10px] font-semibold">{tag}</Text>
                      </View>
                    ))}
                  </View>
                  <View className="flex-row items-center justify-between">
                    <Text className="text-white font-extrabold text-lg">
                      ${item.price.toFixed(2)}
                    </Text>
                    <View className="bg-primary rounded-full w-9 h-9 items-center justify-center">
                      <AntDesign name="arrowright" size={16} color="#FFFFFF" />
                    </View>
                  </View>
                </View>
              </Pressable>
            </Animated.View>
          );
        }}
      />

      {/* Pagination dots */}
      <View className="flex-row justify-center items-center gap-1.5 mt-4">
        {trendingItems.map((_, index) => {
          const inputRange = [
            (index - 1) * ITEM_WIDTH,
            index * ITEM_WIDTH,
            (index + 1) * ITEM_WIDTH,
          ];

          const dotScale = scrollX.interpolate({
            inputRange,
            outputRange: [1, 1.6, 1],
            extrapolate: 'clamp',
          });

          const dotOpacity = scrollX.interpolate({
            inputRange,
            outputRange: [0.3, 1, 0.3],
            extrapolate: 'clamp',
          });

          return (
            <Animated.View
              key={index}
              className="bg-primary rounded-full"
              style={{
                width: 6,
                height: 6,
                opacity: dotOpacity,
                transform: [{ scale: dotScale }],
              }}
            />
          );
        })}
      </View>
    </View>
  );
}