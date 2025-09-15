import { FlatList, StyleSheet } from 'react-native';
import { useRoute } from '@react-navigation/native';
import MealItem from '../components/MealItem';
import { MEALS, CATEGORIES } from '../data/dummy-data';
import { useLayoutEffect } from 'react';
import { useNavigation } from '@react-navigation/native';


function CategoryOverview({ navigation }) {
    const route = useRoute();
    const { categoryId } = route.params;

    const displayMeals = MEALS.filter(mealItem => {
        return mealItem.categoryIds.indexOf(categoryId) >= 0;
    });



    useLayoutEffect(() => {
        const title = categoryId ? CATEGORIES.find(cat => cat.id === categoryId).title : 'Meals';
        navigation.setOptions({
            title: title
        });
    }, [navigation, categoryId]);


    const renderItem = ({ item }) => {
        const onPressMealItem = () => {
            console.log('Pressed meal item:', item.title);
            navigation.navigate('Dish Overview', { mealId: item.id });
        }

        const mealsItemProps = {
            title: item.title,
            imageUrl: item.imageUrl,
            Duration: item.duration,
            Complexity: item.complexity,
            Affordability: item.affordability, onPress: onPressMealItem
        }
        // Render each meal item here
        return <MealItem {...mealsItemProps} />;
    };

    return (
        <FlatList style={styles.container} data={displayMeals} keyExtractor={item => item.id} renderItem={renderItem} />
    );
}
export default CategoryOverview;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
    }
})