import CustomBotton from "@/components/shared/CustomBotton";
import { Link, router } from "expo-router";
import { SafeAreaView, Text, View } from "react-native";
const HomeScreen = () => {
  return (
    <SafeAreaView>
      <View className="mt-5">
        <Text>HomeScreen</Text>

        <CustomBotton
          className="mb-2"
          color="primary"
          onPress={() => router.push("/products")}
        >
          Productos
        </CustomBotton>

        <CustomBotton
          className="mb-2"
          color="secondary"
          onPress={() => router.push("/profile")}
        >
          Profile
        </CustomBotton>

        <CustomBotton
          className="mb-2"
          color="terciary"
          onPress={() => router.push("/settings")}
        >
          Settings
        </CustomBotton>

        <Link href={"/products"} asChild>
          <CustomBotton
            color="primary"
            className="mb-10"
            variant="text-only"
            onPress={() => router.push("/products")}
          >
            Productos
          </CustomBotton>
        </Link>

        {/* <Link href="/products" className="mb-5">
        Productos
      </Link>
      <Link href="/profile" className="mb-5">
        Profile
      </Link>
      <Link href="/settings" className="mb-5">
        Settings
      </Link> */}
      </View>
    </SafeAreaView>
  );
};
export default HomeScreen;
