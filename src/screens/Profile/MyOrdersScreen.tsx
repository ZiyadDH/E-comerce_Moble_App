import { FlatList, StyleSheet } from "react-native";
import React, { useEffect, useState } from "react";
import { sharedPaddingHorizontal } from "../../styles/sharedStyles";
import OrderItem from "../../components/cart/OrderItem";
import AppSaveView from "../../components/views/AppSafeView";
import { fetchUserOrders } from "../../config/dataServices";
import { getDateFromFireStoreTimeStampObject } from "../../helpers/dateTimeHelper";


const MyOrdersScreen = () => {

  const [ordersList, setOrdersList] = useState([])

  const getOrders = async() => {
     const response = await fetchUserOrders()
     setOrdersList(response)
  }

  useEffect(() => {
    getOrders()
  },[])

   return (
    <AppSaveView>
      <FlatList
        contentContainerStyle={{ paddingHorizontal: sharedPaddingHorizontal }}
        data={ordersList}
        keyExtractor={(item, index) => item?.id.toString()}
        renderItem={({ item }) => { 

          return (
       <OrderItem
            date={getDateFromFireStoreTimeStampObject(item?.createdAt)}
            totalAmount={item?.totalProductsPricesSum ?? 0}
            totalPrice={item?.totalPrice ?? 0}
            style={{ marginBottom: 10 }}
          />
        )}}
      />
    </AppSaveView>
  );
};

export default MyOrdersScreen;

const styles = StyleSheet.create({});