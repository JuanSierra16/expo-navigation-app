import { products } from "@/store/products.store";
import { Link } from "expo-router";
import { FlatList, Text, View } from "react-native";
const ProductsScreen = () => {
  return (
    <View className="flex flex-1">
      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View className="p-4 border-b border-gray-200">
            <Text className="text-lg font-semibold">{item.title}</Text>
            <Text className="text-gray-600">{item.description}</Text>
            <View className="flex flex-row justify-between items-center mt-2">
              <Text className="text-green-600">${item.price.toFixed(2)}</Text>
              <Link href={`/products/${item.id}`} className="text-blue-600">
                Ver detalles
              </Link>
            </View>
          </View>
        )}
      />
    </View>
  );
};
export default ProductsScreen;
