import { AntDesign } from "@expo/vector-icons";
import { useState } from "react";
import { Image, Pressable, Text, View } from "react-native";
import Toast from 'react-native-toast-message';
import { useDispatch, useSelector } from 'react-redux';
import type { CoffeeItem } from "../../assets/mockdata";
import { addToCart, decreaseQuantity } from '../../store/cartSlice';

type Props = {
    item: CoffeeItem;
    onPress?: () => void;
    onAdd?: () => void;
};

export default function CoffeeCard({ item, onPress, onAdd }: Props) {
    const dispatch = useDispatch();
    const [pressed, setPressed] = useState(false);

    const quantity = useSelector((state) => {
        const cartItem = state.cart.items.find((i) => i.id === item.id);
        return cartItem?.quantity ?? 0;
    });

    const handleAddToCart = () => {
        dispatch(addToCart(item));
        Toast.show({
            type: 'success',
            text1: 'Added to cart',
            text2: item.name,
            position: 'bottom',
            visibilityTime: 1500,
        });
        onAdd?.();
    };

    const handleDecrement = () => {
        dispatch(decreaseQuantity(item.id));
    };

    return (
        <Pressable
            onPress={onPress}
            onPressIn={() => setPressed(true)}
            onPressOut={() => setPressed(false)}
            className="bg-white rounded-3xl overflow-hidden"
            style={{
                width: "47%",
                transform: [{ scale: pressed ? 0.97 : 1 }],
                shadowColor: "#3A2318",
                shadowOffset: { width: 0, height: 6 },
                shadowOpacity: 0.1,
                shadowRadius: 14,
                elevation: 4,
            }}
        >
            <View className="relative">
                <Image
                    source={{ uri: item.image }}
                    style={{ width: "100%", height: 168 }}
                    resizeMode="cover"
                />

                <View className="absolute top-2.5 right-2.5 bg-black/55 rounded-full px-2 py-1 flex-row items-center gap-1">
                    <AntDesign name="star" size={10} color="#FFC542" />
                    <Text className="text-white text-xs font-semibold">
                        {item.rating}
                    </Text>
                </View>

                {quantity > 0 && (
                    <View className="absolute top-2.5 left-2.5 bg-primary rounded-full min-w-[24px] h-[24px] px-1.5 items-center justify-center border-2 border-white">
                        <Text className="text-white text-xs font-bold">{quantity}</Text>
                    </View>
                )}
            </View>

            <View className="p-3.5">
                <Text className="text-ink font-bold text-base leading-5" numberOfLines={1}>
                    {item.name}
                </Text>
                <Text className="text-ink/45 text-xs mt-0.5 mb-3" numberOfLines={1}>
                    {item.subtitle}
                </Text>

                <View className="flex-row items-center justify-between">
                    <Text className="text-ink font-extrabold text-lg">
                        ${item.price.toFixed(2)}
                    </Text>

                    {quantity === 0 ? (
                        <Pressable
                            onPress={handleAddToCart}
                            hitSlop={8}
                            accessibilityLabel={`Add ${item.name} to cart`}
                            className="bg-primary rounded-full w-9 h-9 items-center justify-center active:opacity-70"
                            style={{
                                shadowColor: "#C1694F",
                                shadowOffset: { width: 0, height: 3 },
                                shadowOpacity: 0.35,
                                shadowRadius: 5,
                                elevation: 3,
                            }}
                        >
                            <AntDesign name="plus" size={16} color="#FFFFFF" />
                        </Pressable>
                    ) : (
                        <View
                            className="flex-row items-center bg-primary rounded-full"
                            style={{
                                shadowColor: "#C1694F",
                                shadowOffset: { width: 0, height: 3 },
                                shadowOpacity: 0.35,
                                shadowRadius: 5,
                                elevation: 3,
                            }}
                        >
                            <Pressable
                                onPress={handleDecrement}
                                hitSlop={8}
                                accessibilityLabel={`Remove one ${item.name} from cart`}
                                className="w-8 h-8 items-center justify-center active:opacity-70"
                            >
                                <AntDesign name="minus" size={14} color="#FFFFFF" />
                            </Pressable>
                            <Text className="text-white font-bold text-xs w-4 text-center">
                                {quantity}
                            </Text>
                            <Pressable
                                onPress={handleAddToCart}
                                hitSlop={8}
                                accessibilityLabel={`Add one more ${item.name} to cart`}
                                className="w-8 h-8 items-center justify-center active:opacity-70"
                            >
                                <AntDesign name="plus" size={14} color="#FFFFFF" />
                            </Pressable>
                        </View>
                    )}
                </View>
            </View>
        </Pressable>
    );
}