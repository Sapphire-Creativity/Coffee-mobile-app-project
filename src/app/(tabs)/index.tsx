import CoffeeCard from '@/components/CoffeeCard';
import TrendingSection from '@/components/TrendingSection';
import { AntDesign, Feather } from '@expo/vector-icons';
import { useRouter } from "expo-router";
import { useState } from 'react';
import { categories, coffeeItems } from '../../../assets/mockdata';

import {
  Image,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

// Time-aware greeting
const getGreeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
};

// Featured promo
const FEATURED = {
  title: 'Buy one get one FREE',
  subtitle: 'Today only — on all lattes and macchiatos',
  image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600',
};

const HomeScreen = () => {
  const insets = useSafeAreaInsets();
  const [activeCategory, setActiveCategory] = useState('all');
  const [search, setSearch] = useState('');

  const isSearching = search.trim().length > 0;
  const router = useRouter()

  const filteredItems = isSearching
    ? coffeeItems.filter(
      (item) =>
        item.name.toLowerCase().includes(search.toLowerCase()) ||
        item.subtitle.toLowerCase().includes(search.toLowerCase())
    )
    : activeCategory === 'all'
      ? coffeeItems
      : coffeeItems.filter((item) => item.categoryId === activeCategory);

  const sectionLabel = isSearching
    ? `${filteredItems.length} result${filteredItems.length !== 1 ? 's' : ''} for "${search}"`
    : categories.find((c) => c.id === activeCategory)?.label ?? 'Menu';

  return (
    <View className="flex-1 bg-bg">
      {/* Dark header */}
      <SafeAreaView className="bg-ink rounded-b-3xl px-6 pb-6">
        {/* Greeting row */}
        <View className="flex-row items-center justify-between mt-2 mb-5">
          <View>
            <Text className="text-white/50 text-xs mb-0.5">
              {getGreeting()} 👋
            </Text>
            <Text className="text-white text-lg font-bold">
              Johnpeter Izuchukwu
            </Text>
          </View>
          {/* Notification bell */}
          <Pressable className="bg-white/10 rounded-full p-2.5 active:opacity-70">
            <Feather name="bell" size={18} color="#FFFFFF" />
          </Pressable>
        </View>

        {/* Search row */}
        <View className="flex-row items-center gap-3">
          <View className="flex-1 flex-row items-center bg-white/10 rounded-xl px-4 py-3 gap-2">
            <Feather name="search" size={18} color="#9A9A9A" />
            <TextInput
              value={search}
              onChangeText={setSearch}
              placeholder="Search coffee..."
              placeholderTextColor="#9A9A9A"
              className="flex-1 text-white text-sm"
            />
            {search.length > 0 && (
              <Pressable onPress={() => setSearch('')}>
                <Feather name="x" size={15} color="#9A9A9A" />
              </Pressable>
            )}
          </View>
          <Pressable className="bg-primary rounded-xl p-3 active:opacity-70">
            <Feather name="sliders" size={18} color="#FFFFFF" />
          </Pressable>
        </View>
      </SafeAreaView>

      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: insets.bottom + 120 }}
      >
        {/* Featured promo banner — hidden during search */}
        {!isSearching && (
          <View className="mx-6 mt-6 rounded-2xl overflow-hidden">
            <Image
              source={{ uri: FEATURED.image }}
              style={{ width: '100%', height: 150 }}
              resizeMode="cover"
            />
            {/* Gradient overlay */}
            <View
              className="absolute inset-0 bg-ink/50 rounded-2xl justify-end p-4"
            >
              <View className="bg-primary self-start px-2 py-0.5 rounded-full mb-2">
                <Text className="text-white text-xs font-bold">Promo</Text>
              </View>
              <Text className="text-white text-lg font-bold leading-snug">
                {FEATURED.title}
              </Text>
              <Text className="text-white/70 text-xs mt-1">
                {FEATURED.subtitle}
              </Text>
            </View>
          </View>
        )}

        {/* Trending section — hidden during search */}
        {!isSearching && (
          <View className="mt-6">
            <TrendingSection />
          </View>
        )}

        {/* Category pills — hidden during search */}
        {!isSearching && (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            className="mt-5"
            contentContainerStyle={{ paddingHorizontal: 24, gap: 10 }}
          >
            {categories.map((category) => {
              const isActive = activeCategory === category.id;
              return (
                <Pressable
                  key={category.id}
                  onPress={() => setActiveCategory(category.id)}
                  className={`px-5 py-2.5 rounded-full ${isActive
                    ? 'bg-primary'
                    : 'bg-white border border-muted'
                    }`}
                >
                  <Text
                    className={`text-sm font-semibold ${isActive ? 'text-white' : 'text-ink/60'
                      }`}
                  >
                    {category.label}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>
        )}

        {/* Section label */}
        <View className="flex-row items-center justify-between px-6 mt-5 mb-1">
          <Text className="text-ink text-base font-bold">{sectionLabel}</Text>
          {!isSearching && (
            <Pressable>
              <Text className="text-primary text-xs font-semibold">
                See all
              </Text>
            </Pressable>
          )}
        </View>

        {/* Coffee grid */}
        <View
          className="flex-row flex-wrap justify-between px-6 mt-3"
          style={{ gap: 16 }}
        >
          {filteredItems.map((item) => (
            <CoffeeCard onPress={() => router.push(`/menu/${item.id}`)} key={item.id} item={item} />
          ))}
        </View>

        {/* Empty state */}
        {filteredItems.length === 0 && (
          <View className="items-center mt-16">
            <AntDesign name="coffee" size={48} color="#E3E3E3" />
            <Text className="text-ink/40 text-base mt-3">
              {isSearching ? 'No drinks found' : 'Nothing here yet'}
            </Text>
            <Text className="text-ink/30 text-sm mt-1">
              {isSearching
                ? 'Try a different search term'
                : 'Check back soon for new drinks'}
            </Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
};

export default HomeScreen;