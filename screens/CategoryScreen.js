import { View, Text, FlatList } from "react-native";
import { CATEGORIES } from "../data/dummy-data";
import CategoryItem from "../components/CategoryItem";
import { useNavigation } from "@react-navigation/native";

function CategoryScreen() {
    const navigate = useNavigation();
    function renderCategoryItem(itemData) {
        return <CategoryItem title={itemData.item.title} color={itemData.item.color} onPress={() => {
            navigate.navigate('Category Overview', {
                categoryId: itemData.item.id
            });
        }} />;
    }
    return <FlatList data={CATEGORIES} keyExtractor={item => item.id} renderItem={renderCategoryItem} numColumns={2} />
}


export default CategoryScreen;