import { products } from "@/store/products.store";
import { useLocalSearchParams } from "expo-router";
import { Text, View } from "react-native";
const ProductScreen = () => {
  const { id } = useLocalSearchParams();

  const product = products.find((p) => p.id === id);

  return (
    <View>
      {product ? (
        <View className="p-4">
          <Text className="text-2xl font-bold mb-2">{product.title}</Text>
          <Text className="text-gray-600 mb-2">{product.description}</Text>
          <Text className="text-green-600">${product.price.toFixed(2)}</Text>
        </View>
      ) : (
        <Text>Producto no encontrado</Text>
      )}
    </View>
  );
};
export default ProductScreen;
