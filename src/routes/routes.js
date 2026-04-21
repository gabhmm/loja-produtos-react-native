import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import Login from "../screens/Login";
import ProductList from "../screens/ProductList";
import ProductDetail from "../screens/ProductDetail";
import DeveloperInfo from "../screens/DeveloperInfo";

const AppStack = createStackNavigator();

export default function Routes() {
  return (
    <NavigationContainer>
      <AppStack.Navigator initialRouteName="Login">
        <AppStack.Screen
          name="Login"
          component={Login}
          options={{ headerShown: false }}
        />
        <AppStack.Screen
          name="ProductList"
          component={ProductList}
          options={{ title: "Produtos" }}rr
        />
        <AppStack.Screen
          name="ProductDetail"
          component={ProductDetail}
          options={{ title: "Detalhes do Produto" }}
        />
        <AppStack.Screen
          name="DeveloperInfo"
          component={DeveloperInfo}
          options={{ title: "Desenvolvedores" }}
        />
      </AppStack.Navigator>
    </NavigationContainer>
  );
}
