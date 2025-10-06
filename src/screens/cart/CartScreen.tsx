import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import AppSaveView from '../../components/views/AppSafeView'
import HomeHeader from '../../components/headers/HomeHeader'
import TotalsView from '../../components/cart/TotalsViews'
import { sharedPaddingHorizontal } from '../../styles/sharedStyles'
import { FlatList, State } from 'react-native-gesture-handler'
import { products } from '../../data/products'
import CartItem from '../../components/cart/CartItem'
import AppButton from '../../components/buttons/AppButton'
import { useNavigation } from '@react-navigation/native'
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from '../../store/Store'
import { addItemToCart, removeItemFromCart, removeProductFromCart } from '../../store/reducers/cartSlice'
import { taxes } from '../../constants/constants'
import { shippingFees } from '../../constants/constants'
import EmptyCart from './EmptyCart'
const CartScreen = () => {

  const navigation = useNavigation()
  const {items} = useSelector((state : RootState) => state.cartSlice)
  const dispatch = useDispatch()
  const totalProductsPricesSum = items.reduce((acc, item) => acc + item.sum, 0);
  const orderTotal = totalProductsPricesSum + shippingFees + taxes;
    return (
    <AppSaveView>
      <HomeHeader />

      {items.length > 0 ? (
        <View style={{ paddingHorizontal: sharedPaddingHorizontal, flex: 1 }}>
          <FlatList
            data={items}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => {
              return (
                <CartItem
                  {...item}
                  price={item.sum}
                  onReducePress={() => dispatch(removeItemFromCart(item))}
                  onDeletePress={() => dispatch(removeProductFromCart(item))}
                  onIncreasePress={() => dispatch(addItemToCart(item))}
                />
              );
            }}
            showsVerticalScrollIndicator={false}
          />

          <TotalsView
            itemsPrice={totalProductsPricesSum}
            orderTotal={orderTotal}
          />
          <AppButton
            title="Continue"
            onPress={() => navigation.navigate("CheckoutScreen")}
          />
        </View>
      ) : (
        <EmptyCart />
      )}
    </AppSaveView>
  );
}

export default CartScreen

const styles = StyleSheet.create({})