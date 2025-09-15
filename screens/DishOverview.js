import { View, Text, Alert } from 'react-native';
import { useRoute } from '@react-navigation/native';


function DishOverview() {
    const route = useRoute();
    const { mealId } = route.params;

    Alert.alert('Meal ID', mealId);
    return (
        <View>
            <Text>Dish Overview Screen</Text>
        </View>
    );
}

export default DishOverview;