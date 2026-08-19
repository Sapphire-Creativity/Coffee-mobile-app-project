import CoffeeCard from '@/components/CoffeeCard';
import { AntDesign, Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useMemo, useRef, useState } from 'react';
import {
  Pressable,
  ScrollView,
  SectionList,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { categories, coffeeItems } from '../../../assets/mockdata';

type CoffeeItem = (typeof coffeeItems)[number];

// Group coffeeItems by category for SectionList
const sections = categories
  .filter((cat) => cat.id !== 'all') // "All Coffee" is a filter, not a real section
  .map((cat) => ({
    title: cat.label,
    id: cat.id,
    data: coffeeItems.filter((item) => item.categoryId === cat.id),
  }))
  .filter((section) => section.data.length > 0);

// Pair items into rows of 2 for the grid layout.
type Row<T> = { key: string; items: T[] };

function pairItems<T extends { id: string }>(arr: T[]): Row<T>[] {
  const rows: Row<T>[] = [];
  for (let i = 0; i < arr.length; i += 2) {
    const items = arr.slice(i, i + 2);
    rows.push({ key: items.map((it) => it.id).join('-'), items });
  }
  return rows;
}

const CATEGORY_ICONS: Record<string, keyof typeof AntDesign.glyphMap> = {
  machiato: 'star',
  latte: 'heart',
  americano: 'Trophy',
  cappuccino: 'like2',
};

const MenuScreen = () => {
  const insets = useSafeAreaInsets();
  const [search, setSearch] = useState('');
  const [activeSection, setActiveSection] = useState(sections[0]?.id ?? '');
  const sectionListRef = useRef<SectionList>(null);
  const router = useRouter();

  const isSearching = search.trim().length > 0;
  const searchResults = coffeeItems.filter(
    (item) =>
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.subtitle.toLowerCase().includes(search.toLowerCase())
  );

  const pairedSections = useMemo(
    () =>
      sections.map((section) => ({
        ...section,
        data: pairItems<CoffeeItem>(section.data),
      })),
    []
  );

  const scrollToSection = (sectionId: string, index: number) => {
    setActiveSection(sectionId);
    sectionListRef.current?.scrollToLocation({
      sectionIndex: index,
      itemIndex: 0,
      viewOffset: 12,
      animated: true,
    });
  };

  return (
    <View className="flex-1 bg-bg">
      {/* Header */}
      <SafeAreaView
        className="bg-ink px-6 pb-7"
        style={{
          borderBottomLeftRadius: 32,
          borderBottomRightRadius: 32,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 6 },
          shadowOpacity: 0.15,
          shadowRadius: 16,
          elevation: 6,
        }}
      >
        <View className="flex-row items-center justify-between mt-2 mb-6">
          <View>
            <Text className="text-white/50 text-xs font-medium uppercase tracking-widest mb-1">
              Explore
            </Text>
            <Text className="text-white text-3xl font-bold">Our Menu</Text>
          </View>
          <View className="bg-white/10 rounded-full w-11 h-11 items-center justify-center">
            <MaterialCommunityIconsFallback />
          </View>
        </View>

        {/* Search */}
        <View
          className="flex-row items-center bg-white rounded-2xl px-4 py-3.5 gap-3"
          style={{
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.12,
            shadowRadius: 10,
            elevation: 4,
          }}
        >
          <Feather name="search" size={18} color="#C67C4E" />
          <TextInput
            value={search}
            onChangeText={setSearch}
            placeholder="Search your favorite brew..."
            placeholderTextColor="#B0B0B0"
            className="flex-1 text-ink text-sm"
          />
          {search.length > 0 && (
            <Pressable
              onPress={() => setSearch('')}
              className="bg-muted rounded-full w-6 h-6 items-center justify-center"
            >
              <Feather name="x" size={13} color="#8D8D8D" />
            </Pressable>
          )}
        </View>
      </SafeAreaView>

      {isSearching ? (
        /* Search results — simple flat grid */
        <ScrollView
          className="flex-1 px-6 pt-5"
          contentContainerStyle={{ paddingBottom: insets.bottom + 120 }}
          showsVerticalScrollIndicator={false}
        >
          <View className="flex-row items-center gap-2 mb-4">
            <Text className="text-ink font-bold text-base">
              {searchResults.length}
            </Text>
            <Text className="text-ink/50 text-sm">
              {searchResults.length === 1 ? 'result' : 'results'} for
            </Text>
            <Text className="text-primary font-semibold text-sm">"{search}"</Text>
          </View>
          <View className="flex-row flex-wrap justify-between" style={{ gap: 16 }}>
            {searchResults.map((item) => (
              <CoffeeCard onPress={() => router.push(`/menu/${item.id}`)} key={item.id} item={item} />
            ))}
          </View>
          {searchResults.length === 0 && (
            <View className="items-center mt-20">
              <View className="bg-tint rounded-full w-20 h-20 items-center justify-center mb-4">
                <Feather name="coffee" size={32} color="#C67C4E" />
              </View>
              <Text className="text-ink font-semibold text-base">No drinks found</Text>
              <Text className="text-ink/40 text-sm mt-1">Try searching for something else</Text>
            </View>
          )}
        </ScrollView>
      ) : (
        <View className="flex-1">
          {/* Category tab strip */}
          <View className="bg-bg">
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ paddingHorizontal: 24, gap: 10, paddingVertical: 16 }}
            >
              {sections.map((section, index) => {
                const isActive = activeSection === section.id;
                return (
                  <Pressable
                    key={section.id}
                    onPress={() => scrollToSection(section.id, index)}
                    className={`px-4 py-2.5 rounded-full flex-row items-center gap-1.5 ${isActive ? 'bg-primary' : 'bg-white border border-muted'
                      }`}
                    style={
                      isActive
                        ? {
                          shadowColor: '#C1694F',
                          shadowOffset: { width: 0, height: 3 },
                          shadowOpacity: 0.25,
                          shadowRadius: 6,
                          elevation: 3,
                        }
                        : undefined
                    }
                  >
                    <Text
                      className={`text-xs font-bold ${isActive ? 'text-white' : 'text-ink/60'
                        }`}
                    >
                      {section.title}
                    </Text>
                  </Pressable>
                );
              })}
            </ScrollView>
            <View className="h-px bg-muted" />
          </View>

          {/* Sectioned menu */}
          <SectionList
            ref={sectionListRef}
            sections={pairedSections}
            keyExtractor={(row) => row.key}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{
              paddingHorizontal: 24,
              paddingBottom: insets.bottom + 120,
              paddingTop: 4,
            }}
            stickySectionHeadersEnabled
            onViewableItemsChanged={({ viewableItems }) => {
              const first = viewableItems.find((v) => v.section);
              if (first?.section) {
                setActiveSection((first.section as any).id);
              }
            }}
            viewabilityConfig={{ itemVisiblePercentThreshold: 40 }}
            renderSectionHeader={({ section }) => (
              <View className="bg-bg pt-5 pb-3">
                <View className="flex-row items-center justify-between">
                  <View className="flex-row items-center gap-2">
                    <View className="w-1.5 h-5 bg-primary rounded-full" />
                    <Text className="text-ink text-lg font-bold">
                      {section.title}
                    </Text>
                  </View>
                  <Text className="text-ink/30 text-xs font-medium">
                    {coffeeItems.filter((i) => i.categoryId === section.id).length} drinks
                  </Text>
                </View>
              </View>
            )}
            renderItem={({ item: row }) => (
              <View
                className="flex-row justify-between"
                style={{ gap: 16, marginBottom: 16 }}
              >
                {row.items.map((item) => (
                  <CoffeeCard onPress={() => router.push(`/menu/${item.id}`)} key={item.id} item={item} />
                ))}
                {row.items.length === 1 && <View style={{ width: '47%' }} />}
              </View>
            )}
          />
        </View>
      )}
    </View>
  );
};

// Small inline glyph for the header's top-right avatar/cup icon slot.
// Swap this out for a real user avatar or notification bell if you have one.
const MaterialCommunityIconsFallback = () => (
  <Feather name="coffee" size={18} color="#FFFFFF" />
);

export default MenuScreen;