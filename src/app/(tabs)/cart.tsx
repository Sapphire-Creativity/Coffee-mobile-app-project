import CartCard from '@/components/CartCard';
import { AntDesign, Feather } from '@expo/vector-icons';
import { Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart, clearCart, decreaseQuantity, removeFromCart } from '../../../store/cartSlice';

const TAX_RATE = 0.08;
const DELIVERY_FEE = 2.0;

const CartScreen = () => {
  const insets = useSafeAreaInsets();
  const dispatch = useDispatch();

  const cartItems = useSelector((state) => state.cart.items);
  const subtotal = useSelector((state) => state.cart.totalCost);

  const tax = subtotal * TAX_RATE;
  const total = subtotal + tax + (subtotal > 0 ? DELIVERY_FEE : 0);

  return (
    <View className="flex-1 bg-bg">

      {/* Header */}
      <SafeAreaView className="px-6 pb-2">
        <View className="flex-row items-center justify-between mt-2">
          <Text className="text-primary text-2xl font-bold">Your Brews</Text>
          {cartItems.length > 0 ? (
            <Pressable
              onPress={() => dispatch(clearCart())}
              className="bg-tint rounded-full px-3.5 py-2.5 flex-row items-center gap-1.5 active:opacity-70"
            >
              <Feather name="trash-2" size={16} color="#C67C4E" />
              <Text className="text-primary text-xs font-semibold">Clear</Text>
            </Pressable>
          ) : (
            <Pressable className="bg-tint rounded-full p-2.5 active:opacity-70">
              <Feather name="shopping-bag" size={20} color="#C67C4E" />
            </Pressable>
          )}
        </View>
      </SafeAreaView>

      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: insets.bottom + 120 }}
      >
        {cartItems.length === 0 ? (
          <View className="items-center justify-center mt-20 px-6">
            <Feather name="coffee" size={48} color="#D9D9D9" />
            <Text className="text-ink/40 text-sm mt-3">Your cart is empty</Text>
          </View>
        ) : (
          <>
            {/* Cart items */}
            <View className="px-6 gap-3 mt-2">
              {cartItems.map((cartItem) => (
                <CartCard
                  key={cartItem.id}
                  item={cartItem}
                  quantity={cartItem.quantity}
                  onIncrease={() => dispatch(addToCart(cartItem))}
                  onDecrease={() => dispatch(decreaseQuantity(cartItem.id))}
                  onRemove={() => dispatch(removeFromCart(cartItem.id))}
                />
              ))}
            </View>

            {/* Promo code */}
            <View className="mx-6 mt-4 bg-white border border-muted rounded-xl flex-row items-center px-4 py-3 gap-3">
              <TextInput
                placeholder="Promo code"
                placeholderTextColor="#9A9A9A"
                className="flex-1 text-ink text-sm"
              />
              <Pressable>
                <Text className="text-primary font-semibold text-sm">Apply</Text>
              </Pressable>
            </View>

            {/* Order summary */}
            <View className="mx-6 mt-4 bg-white rounded-xl py-6 px-5">
              {/* Rows */}
              <View className="gap-3 mb-4">
                <View className="flex-row justify-between">
                  <Text className="text-ink/60 text-sm">Subtotal</Text>
                  <Text className="text-ink text-sm font-semibold">
                    ${subtotal.toFixed(2)}
                  </Text>
                </View>

                <View className="flex-row justify-between">
                  <Text className="text-ink/60 text-sm">Tax</Text>
                  <Text className="text-ink text-sm font-semibold">
                    ${tax.toFixed(2)}
                  </Text>
                </View>

                <View className="flex-row justify-between">
                  <Text className="text-ink/60 text-sm">Delivery Fee</Text>
                  <Text className="text-ink text-sm font-semibold">
                    ${DELIVERY_FEE.toFixed(2)}
                  </Text>
                </View>
              </View>

              {/* Divider */}
              <View className="h-px bg-primary/20 mb-4" />

              {/* Total */}
              <View className="flex-row justify-between items-center mb-5">
                <Text className="text-ink font-bold text-base">Total</Text>
                <Text className="text-primary font-bold text-2xl">
                  ${total.toFixed(2)}
                </Text>
              </View>

              {/* Checkout button */}
              <Pressable className="bg-primary rounded-xl py-4 flex-row items-center justify-center gap-2 active:opacity-80">
                <Text className="text-white font-bold text-base">
                  Proceed to Checkout
                </Text>
                <AntDesign name="arrow-right" size={16} color="#FFFFFF" />
              </Pressable>
            </View>
          </>
        )}
      </ScrollView>
    </View>
  );
};

export default CartScreen;