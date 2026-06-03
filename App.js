import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from '@react-navigation/stack';
import WelcomeScreen from './MobileDevelopmentProject2025/WelcomeScreen';
import Login from './MobileDevelopmentProject2025/Login';
import SignUp from './MobileDevelopmentProject2025/SignUp';
import MainScreen from './MobileDevelopmentProject2025/MainScreen';
import ContactUs from './MobileDevelopmentProject2025/ContactUs';
import Transactions from './MobileDevelopmentProject2025/Transactions';
import SendMoney from './MobileDevelopmentProject2025/SendMoney';
import ReceiveMoney from './MobileDevelopmentProject2025/ReceiveMoney';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="WelcomeScreen">
        <Stack.Screen name="WelcomeScreen" component={WelcomeScreen} />
        <Stack.Screen name="SignUp" component={SignUp} />
        <Stack.Screen name="Login" component={Login} />
        <Stack.Screen name="MainScreen" component={MainScreen} />
        <Stack.Screen name="Transactions" component={Transactions} />
        <Stack.Screen name="SendMoney" component={SendMoney} />
        <Stack.Screen name="ReceiveMoney" component={ReceiveMoney} />
        <Stack.Screen name="ContactUs" component={ContactUs} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
