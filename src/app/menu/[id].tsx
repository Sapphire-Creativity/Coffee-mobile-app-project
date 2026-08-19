import { AntDesign, Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  Text,
  View,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';
import { coffeeItems, getAddonsByIds, getPriceForSize, sizes } from '../../../assets/mockdata';
import { addToCart } from '../../../store/cartSlice';
import { toggleFavourites } from "../../../store/favouriteSlice";

export default function CoffeeDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const item = coffeeItems.find((c) => c.id === id);
  const [selectedSize, setSelectedSize] = useState('M');
  const [expanded, setExpanded] = useState(false);
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [selectedTemperature, setSelectedTemperature] = useState('hot');

  const dispatch = useDispatch();

  const cartItemCount = useSelector((state) =>
    state.cart.items.reduce((sum, i) => sum + i.quantity, 0)
  );

  if (!item) {
    return (
      <View className="flex-1 bg-bg items-center justify-center">
        <Text className="text-ink/40 text-base">Item not found</Text>
      </View>
    );
  }

  const finalPrice = getPriceForSize(item.price, selectedSize);
  const availableAddons = getAddonsByIds(item.availableAddons);
  const totalPrice = finalPrice;

  const cartItemId = item.id + selectedSize;

  const quantity = useSelector((state) => {
    const cartItem = state.cart.items.find((i) => i.id === cartItemId);
    return cartItem?.quantity ?? 0;
  });

  const handleAddToCart = () => {
    const cartItem = {
      ...item,
      id: cartItemId,
      price: totalPrice,
      size: selectedSize,
      addons: selectedAddons,
      temperature: selectedTemperature,
    };
    dispatch(addToCart(cartItem));
  };

  const handleProceedToCart = () => {
    router.push('/cart');
  };

  const handleToggleFavourite = (item) => {
    dispatch(toggleFavourites(item))
  }
  const favouriteItems = useSelector(
    (state: any) => state.favourites.items
  );
  const isFavourite = favouriteItems.some(
    (fav: any) => fav.id === item.id
  );

  const description = item.description ||
    `${item.name} is a premium coffee crafted with carefully selected ingredients.`;

  const shortDescription = description.slice(0, 120) + '...';

  const toggleAddon = (addonId: string) => {
    setSelectedAddons(prev =>
      prev.includes(addonId)
        ? prev.filter(id => id !== addonId)
        : [...prev, addonId]
    );
  };

  return (
    <View className="flex-1 bg-bg">
      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: insets.bottom + 140 }}
      >
        {/* Hero image with header overlaid */}
        <View style={{ height: 340 }}>
          <Image
            source={{ uri: item.image }}
            style={{ width: '100%', height: 340 }}
            resizeMode="cover"
          />

          {/* Header row */}
          <SafeAreaView
            className="absolute top-0 left-0 right-0 px-6"
            style={{ paddingTop: 8 }}
          >
            <View className="flex-row items-center justify-between mt-2">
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
                <Feather name="arrow-left" size={18} color="#313131" />
              </Pressable>

              <View className="flex-row items-center gap-3">
                <Pressable
                  onPress={handleProceedToCart}
                  className="bg-white rounded-full w-11 h-11 items-center justify-center active:opacity-70"
                  style={{
                    shadowColor: "#000",
                    shadowOffset: { width: 0, height: 2 },
                    shadowOpacity: 0.15,
                    shadowRadius: 6,
                    elevation: 3,
                  }}
                >
                  <Feather name="shopping-bag" size={18} color="#313131" />
                  {cartItemCount > 0 && (
                    <View className="absolute -top-1 -right-1 bg-primary rounded-full min-w-[18px] h-[18px] px-1 items-center justify-center border-2 border-white">
                      <Text className="text-white text-[10px] font-bold">
                        {cartItemCount}
                      </Text>
                    </View>
                  )}
                </Pressable>

                <Pressable
                  onPress={() => handleToggleFavourite(item)}
                  className="bg-white rounded-full w-11 h-11 items-center justify-center active:opacity-70"
                  style={{
                    shadowColor: "#000",
                    shadowOffset: { width: 0, height: 2 },
                    shadowOpacity: 0.15,
                    shadowRadius: 6,
                    elevation: 3,
                  }}
                >
                  {isFavourite ? (
                    <AntDesign name="heart" size={18} color="#C67C4E" />   // filled, brand color = favourited
                  ) : (
                    <Feather name="heart" size={18} color="#313131" />      // outline, neutral = not favourited
                  )}
                </Pressable>
              </View>
            </View>
          </SafeAreaView>

          {/* Badges */}
          <View className="absolute bottom-4 left-6 flex-row gap-2">
            {item.isPopular && (
              <View className="bg-[#FFC542] px-3 py-1.5 rounded-full flex-row items-center gap-1">
                <AntDesign name="star" size={12} color="#fff" />
                <Text className="text-white text-xs font-bold">Popular</Text>
              </View>
            )}
            {item.isNew && (
              <View className="bg-[#4CAF50] px-3 py-1.5 rounded-full">
                <Text className="text-white text-xs font-bold">New</Text>
              </View>
            )}
          </View>

          {/* Soft fade into content for a smoother transition */}
          <View
            className="absolute bottom-0 left-0 right-0 bg-bg"
            style={{ height: 24, borderTopLeftRadius: 28, borderTopRightRadius: 28, marginBottom: -1 }}
          />
        </View>

        {/* Content */}
        <View className="px-6 pt-5">
          {/* Name + subtitle + tags */}
          <View className="mb-4">
            <Text className="text-ink text-2xl font-bold mb-1">
              {item.name}
            </Text>
            <Text className="text-ink/50 text-sm mb-3">{item.subtitle}</Text>

            <View className="flex-row flex-wrap gap-2">
              {item.tags.map((tag) => (
                <View
                  key={tag}
                  className="bg-tint rounded-full px-3 py-1.5"
                >
                  <Text className="text-primary text-xs font-semibold">{tag}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Rating + Prep time */}
          <View className="flex-row items-center gap-5 mb-5">
            <View className="flex-row items-center gap-1.5">
              <View className="bg-[#FFF6E0] rounded-full w-7 h-7 items-center justify-center">
                <AntDesign name="star" size={13} color="#FFC542" />
              </View>
              <Text className="text-ink font-bold text-sm">{item.rating}</Text>
              <Text className="text-ink/40 text-sm">({item.reviewCount})</Text>
            </View>
            <View className="flex-row items-center gap-1.5">
              <View className="bg-tint rounded-full w-7 h-7 items-center justify-center">
                <Feather name="clock" size={13} color="#C67C4E" />
              </View>
              <Text className="text-ink/50 text-sm">{item.prepTime}</Text>
            </View>
          </View>

          {/* Divider */}
          <View className="h-px bg-muted mb-5" />

          {/* Description */}
          <Text className="text-ink text-base font-bold mb-2">
            Description
          </Text>
          <Text className="text-ink/60 text-sm leading-6">
            {expanded ? description : shortDescription}
            {!expanded && (
              <Text
                className="text-primary font-semibold"
                onPress={() => setExpanded(true)}
              >
                {' '}Read More
              </Text>
            )}
          </Text>

          {/* Temperature Selector */}
          <Text className="text-ink text-base font-bold mt-6 mb-3">
            Temperature
          </Text>
          <View className="flex-row gap-2.5">
            {['hot', 'iced', 'extra-hot', 'warm'].map((temp) => {
              const isActive = selectedTemperature === temp;
              const labels: Record<string, string> = {
                hot: '☕ Hot',
                iced: '🧊 Iced',
                'extra-hot': '🔥 Extra Hot',
                warm: '🌡️ Warm',
              };
              return (
                <Pressable
                  key={temp}
                  onPress={() => setSelectedTemperature(temp)}
                  className={`flex-1 py-3 rounded-2xl items-center border ${isActive
                    ? 'bg-primary border-primary'
                    : 'bg-white border-muted'
                    }`}
                >
                  <Text
                    className={`font-semibold text-xs ${isActive ? 'text-white' : 'text-ink/60'
                      }`}
                  >
                    {labels[temp]}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          {/* Size selector */}
          <Text className="text-ink text-base font-bold mt-6 mb-3">
            Size
          </Text>
          <View className="flex-row gap-3">
            {sizes.map((size) => {
              const isActive = selectedSize === size.id;
              return (
                <Pressable
                  key={size.id}
                  onPress={() => setSelectedSize(size.id)}
                  className={`flex-1 py-3.5 rounded-2xl items-center border ${isActive
                    ? 'bg-tint border-primary border-2'
                    : 'bg-white border-muted'
                    }`}
                >
                  <Text
                    className={`font-bold text-sm ${isActive ? 'text-primary' : 'text-ink/60'
                      }`}
                  >
                    {size.label}
                  </Text>
                  <Text
                    className={`text-xs mt-0.5 ${isActive ? 'text-primary/70' : 'text-ink/30'
                      }`}
                  >
                    ${getPriceForSize(item.price, size.id).toFixed(2)}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          {/* Nutrition Info */}
          <View className="flex-row gap-3 mt-6">
            <View className="bg-white rounded-2xl p-3.5 flex-1 border border-muted">
              <View className="flex-row items-center gap-1.5 mb-1.5">
                <MaterialCommunityIcons name="fire" size={14} color="#FF6B6B" />
                <Text className="text-ink/50 text-xs">Calories</Text>
              </View>
              <Text className="font-bold text-ink text-lg">
                {item.calories[selectedSize as keyof typeof item.calories] || "N/A"}
              </Text>
            </View>

            <View className="bg-white rounded-2xl p-3.5 flex-1 border border-muted">
              <View className="flex-row items-center gap-1.5 mb-1.5">
                <MaterialCommunityIcons name="lightning-bolt" size={14} color="#FFC542" />
                <Text className="text-ink/50 text-xs">Caffeine</Text>
              </View>
              <Text className="font-bold text-ink text-lg">
                {item.caffeine[selectedSize as keyof typeof item.caffeine] || "N/A"}
              </Text>
            </View>
          </View>

          {/* Addons Section */}
          <Text className="text-ink text-base font-bold mt-6 mb-3">
            Add-ons
          </Text>
          <View className="flex-row flex-wrap gap-2">
            {availableAddons.map((addon) => {
              const isSelected = selectedAddons.includes(addon.id);
              return (
                <Pressable
                  key={addon.id}
                  onPress={() => toggleAddon(addon.id)}
                  className={`flex-row items-center gap-1.5 py-2.5 px-3.5 rounded-full border ${isSelected
                    ? 'bg-primary border-primary'
                    : 'bg-white border-muted'
                    }`}
                >
                  <Text className="text-sm">{addon.icon}</Text>
                  <Text
                    className={`text-xs font-semibold ${isSelected ? 'text-white' : 'text-ink/70'
                      }`}
                  >
                    {addon.name}
                  </Text>
                  {isSelected && (
                    <AntDesign name="check-circle" size={12} color="#FFFFFF" />
                  )}
                </Pressable>
              );
            })}
          </View>
        </View>
      </ScrollView>

      {/* Sticky bottom bar */}
      <View
        className="bg-white border-t border-muted px-6 pt-4"
        style={{
          paddingBottom: insets.bottom + 16,
          shadowColor: "#000",
          shadowOffset: { width: 0, height: -4 },
          shadowOpacity: 0.06,
          shadowRadius: 12,
          elevation: 8,
        }}
      >
        <View className="flex-row items-center justify-between mb-3">
          <View>
            <Text className="text-ink/50 text-xs mb-0.5">Total Price</Text>
            <Text className="text-primary text-2xl font-extrabold">
              ${totalPrice.toFixed(2)}
            </Text>
          </View>

          {cartItemCount > 0 && (
            <Pressable
              onPress={handleProceedToCart}
              className="flex-row items-center gap-1.5 active:opacity-70"
            >
              <Text className="text-primary text-sm font-semibold">
                View Cart ({cartItemCount})
              </Text>
              <Feather name="arrow-right" size={14} color="#C67C4E" />
            </Pressable>
          )}
        </View>

        <View className="flex-row gap-3">
          <Pressable
            onPress={handleAddToCart}
            className="flex-1 bg-primary rounded-2xl py-4 flex-row items-center justify-center gap-2 active:opacity-80"
          >
            <Feather name="shopping-bag" size={16} color="#FFFFFF" />
            <Text className="text-white font-bold text-base">Add to Cart</Text>
            {quantity > 0 && (
              <View className="bg-white/25 rounded-full min-w-[22px] h-[22px] px-1.5 items-center justify-center">
                <Text className="text-white text-xs font-bold">{quantity}</Text>
              </View>
            )}
          </Pressable>

          {cartItemCount > 0 && (
            <Pressable
              onPress={handleProceedToCart}
              className="bg-tint rounded-2xl w-14 items-center justify-center active:opacity-70 border border-primary/20"
            >
              <Feather name="shopping-cart" size={20} color="#C67C4E" />
            </Pressable>
          )}
        </View>
      </View>
    </View>
  );
}