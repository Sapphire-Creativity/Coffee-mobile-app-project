import { AntDesign, Feather } from '@expo/vector-icons';
import { Image, Pressable, Text, View } from 'react-native';
import { getAddonsByIds, sizes } from '../../assets/mockdata';

type CartItemProps = {
  id: string;
  name: string;
  subtitle: string;
  image: string;
  price: number;
  size?: string;
  temperature?: string;
  addons?: string[];
};

type Props = {
  item: CartItemProps;
  quantity: number;
  onIncrease: () => void;
  onDecrease: () => void;
  onRemove: () => void;
};

const CartCard = ({ item, quantity, onIncrease, onDecrease, onRemove }: Props) => {
  const sizeLabel = sizes.find((s) => s.id === item.size)?.label;
  const addonNames = item.addons?.length ? getAddonsByIds(item.addons).map((a) => a.name) : [];

  return (
    <View className="bg-white rounded-xl flex-row items-center p-3 gap-3 border border-muted">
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
          <Pressable onPress={onRemove} className="p-1 active:opacity-60">
            <Feather name="trash-2" size={16} color="#C4C4C4" />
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
            $ {item.price.toFixed(2)}
          </Text>

          {/* Quantity counter */}
          <View className="flex-row items-center bg-tint rounded-xl px-2 py-1 gap-3">
            <Pressable
              onPress={onDecrease}
              className="bg-primary rounded-md w-7 h-7 items-center justify-center active:opacity-70"
            >
              <AntDesign name="minus" size={14} color="#FFFFFF" />
            </Pressable>

            <Text className="text-ink font-semibold text-sm w-4 text-center">
              {quantity}
            </Text>

            <Pressable
              onPress={onIncrease}
              className="bg-primary rounded-md w-7 h-7 items-center justify-center active:opacity-70"
            >
              <AntDesign name="plus" size={14} color="#FFFFFF" />
            </Pressable>
          </View>
        </View>
      </View>
    </View>
  );
};

export default CartCard;