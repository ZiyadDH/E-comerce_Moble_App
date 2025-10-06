import { createStackNavigator } from "@react-navigation/stack";
import AuthStack from "./AuthStack";
import MainAppBottomTabs from "./MainAppBottomTabs";
import CheckoutScreen from "../screens/cart/CheckoutScreen";
import MyOrdersScreen from "../screens/Profile/MyOrdersScreen";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useDispatch, useSelector } from "react-redux";
import { setLoading, setUserData } from "../store/reducers/userSlice";
import { useEffect } from "react";
import { useState } from "react";
import { RootState } from "../store/store";
import { ActivityIndicator, View } from "react-native";
import { AppColors } from "../styles/colors";
import { useTranslation } from "react-i18next";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../config/firebase";

const Stack = createStackNavigator();

export default function MainAppStack() {
  const {t} = useTranslation()
  /*  approche pour enregistrer les information dans redux store et local stirage 
 
  const dispatch = useDispatch();
  const {userData , isLoading} = useSelector((state: RootState) => state.userSlice)

  const isUserLoggedIn = async () => {
    try {
      const storedUserData = await AsyncStorage.getItem("USER_DATA");
      console.log(storedUserData);
      
      if (storedUserData) { 
        dispatch(setUserData(JSON.parse(storedUserData)));
      }else {
        dispatch(setLoading(false))
      }
    } catch (error) {
      console.error("Error reading stored user", error);
      dispatch(setLoading(false))
    }
  };

  useEffect(() => {
    isUserLoggedIn();
  }, []);

  
 */
const [isLoading, setIsLoading] = useState<boolean>(true)
const [userData, setUserData] = useState<object | null>(null)

useEffect(() => {
    onAuthStateChanged(auth, (userDataFromFireBase) => {
        if (userDataFromFireBase) {
            console.log("User is Signed In")
            setIsLoading(false)
            setUserData(userDataFromFireBase)
        } else {
            console.log("User is Signed Out")
            setIsLoading(false)
        }
    });
}, [])

if (isLoading) {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <ActivityIndicator size="large" color={AppColors.primary} />
    </View>
  );
}


  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
      initialRouteName={ userData ? "MainAppBottomTabs" : "AuthStack"}
    >
      <Stack.Screen name="AuthStack" component={AuthStack} />
      <Stack.Screen name="MainAppBottomTabs" component={MainAppBottomTabs} />
      <Stack.Screen
        name="CheckoutScreen"
        options={{ headerShown: true, title:t("checkoutScreen") }}
        component={CheckoutScreen}
      />
      <Stack.Screen
        name="MyOrdersScreen"
        options={{ headerShown: true, title:t("myOrdersTitle") }}
        component={MyOrdersScreen}
      />
    </Stack.Navigator>
  );
}
