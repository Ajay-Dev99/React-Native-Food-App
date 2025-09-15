import { StatusBar } from 'expo-status-bar';
import CategoryScreen from './screens/CategoryScreen';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import CategoryOverview from './screens/CategoryOverView';
import DishOverview from './screens/DishOverview';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <>
      <StatusBar style="light" />
      <NavigationContainer >
        <Stack.Navigator screenOptions={{
          headerStyle: { backgroundColor: '#351401' },
          headerTintColor: 'white',
          contentStyle: { backgroundColor: '#3f2f25' }
        }}>
          <Stack.Screen name="Meals Categories" component={CategoryScreen} options={{
            title: 'All Categories',

          }} />
          <Stack.Screen name="Category Overview" component={CategoryOverview} options={{
            title: 'Category Overview'
          }} />
          <Stack.Screen name="Dish Overview" component={DishOverview} options={{
            title: 'Dish Overview'
          }} />
        </Stack.Navigator>
      </NavigationContainer>
    </>
  );
}






