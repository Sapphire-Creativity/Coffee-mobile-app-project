import { AntDesign, Feather } from '@expo/vector-icons';
import { Image, Pressable, Text, View } from 'react-native';
import { useDispatch } from 'react-redux';
import { getAddonsByIds, sizes } from '../../assets/mockdata';
import { toggleFavourites } from '../../store/favouriteSlice';

type CartItemProps = {
    id: string;
    name: string;
    subtitle: string;
    image: string;
    price: number;
    size?: string;
    temperature?: string;
    addons?: string[];
    rating?: number;
};

type Props = {
    item: CartItemProps;
    onPress?: () => void;
};

const FavouriteCard = ({ item, onPress }: Props) => {
    const sizeLabel = sizes.find((s) => s.id === item.size)?.label;
    const addonNames = item.addons?.length ? getAddonsByIds(item.addons).map((a) => a.name) : [];
    const dispatch = useDispatch();

    const handleRemoveFavourite = () => {
        dispatch(toggleFavourites(item));
    };

    return (
        <Pressable onPress={onPress} className="bg-white rounded-xl flex-row items-center p-3 gap-3 border border-muted">
            {/* Image */}
            <Image
                source={{ uri: item.image }}
                style={{ width: 90, height: 90, borderRadius: 12 }}
                resizeMode="cover"
            />

            {/* Content */}
            <View className="flex-1 gap-1">
                <View className="flex-row items-start justify-between">
                    <Text className="text-ink text-base font-bold flex-1 mr-2" numberOfLines={1}>
                        {item.name}
                    </Text>
                    <Pressable onPress={handleRemoveFavourite} hitSlop={8} className="p-1 active:opacity-60">
                        <Feather name="heart" size={16} color="#C67C4E" />
                    </Pressable>
                </View>

                {sizeLabel ? (
                    <Text className="text-ink/50 text-xs" numberOfLines={1}>
                        {sizeLabel}
                        {item.temperature ? ` · ${item.temperature}` : ''}
                    </Text>
                ) : (
                    <Text className="text-ink/50 text-xs">{item.subtitle}</Text>
                )}

                {addonNames.length > 0 && (
                    <Text className="text-ink/40 text-xs" numberOfLines={1}>
                        + {addonNames.join(', ')}
                    </Text>
                )}

                <View className="flex-row items-center justify-between mt-2">
                    <Text className="text-ink text-lg font-bold">
                        ${item.price.toFixed(2)}
                    </Text>

                    <View className=" bg-black/55 rounded-full px-2 py-1 flex-row items-center gap-1">
                        <AntDesign name="star" size={10} color="#FFC542" />
                        <Text className="text-white text-xs font-semibold">
                            {item.rating}
                        </Text>
                    </View>
                </View>
            </View>
        </Pressable>
    );
};

export default FavouriteCard;