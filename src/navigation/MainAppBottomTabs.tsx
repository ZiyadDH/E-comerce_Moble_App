import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from '../screens/home/HomeScreen';
import ProfileScreen from '../screens/Profile/ProfileScreen';
import CartScreen from '../screens/cart/CartScreen';
import { AppColors } from '../styles/colors';
import { s, vs } from 'react-native-size-matters';
import { Ionicons } from "@expo/vector-icons";
import { IS_Android } from '../constants/constants';
import { useTranslation } from 'react-i18next';

const Tab = createBottomTabNavigator();

export default function MainAppBottomTabs() {
    const { t } = useTranslation();

    return (
        <Tab.Navigator
            screenOptions={{
                headerShown: false,
                tabBarActiveTintColor: AppColors.primary,
                tabBarLabelStyle: {
                    marginTop: vs(4),
                    fontSize: s(12),
                },
            }}
        >
            <Tab.Screen 
                name="Home" 
                component={HomeScreen} 
                options={{
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons name='home' size={size} color={color}/>
                    ),
                    title: t("home")
                }}
            />
            <Tab.Screen 
                name="Cart" 
                component={CartScreen} 
                options={{
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons name='cart' size={size} color={color}/>
                    ),
                    title: t("cart")
                }}
            />
            <Tab.Screen 
                name="Profile" 
                component={ProfileScreen}
                options={{
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons name='person' color={color} size={size} />
                    ),
                    title: t("profile")
                }}
            />
        </Tab.Navigator>
    );
}