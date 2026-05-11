import { useLocalSearchParams } from "expo-router";

import {
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import { restaurants } from "../../data/restaurants";
import { useCartStore } from "../../store/cartStore";

export default function RestaurantScreen() {
  const { id } =
    useLocalSearchParams();

  const {
    cart,
    addToCart,
    increaseQuantity,
    decreaseQuantity,
  } = useCartStore();

  const restaurant =
    restaurants.find(
      (item) => item.id === id
    );

  if (!restaurant) {
    return (
      <SafeAreaView
        style={styles.center}
      >
        <Text style={styles.notFound}>
          Restaurant not found
        </Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView
      style={styles.container}
    >
      <ScrollView
        showsVerticalScrollIndicator={
          false
        }
      >
        {/* Banner */}

        <Image
          source={{
            uri: restaurant.image,
          }}
          style={styles.banner}
        />

        {/* Info */}

        <View
          style={styles.infoContainer}
        >
          <Text style={styles.name}>
            {restaurant.name}
          </Text>

          <Text
            style={styles.category}
          >
            {restaurant.category}
          </Text>

          <View style={styles.row}>
            <Text style={styles.meta}>
              ⭐ {restaurant.rating}
            </Text>

            <Text style={styles.meta}>
              ⏱ {restaurant.time}
            </Text>
          </View>
        </View>

        {/* Menu */}

        <Text style={styles.menuTitle}>
          Recommended Dishes
        </Text>

        {restaurant.menu.map(
          (dish) => {
            const cartItem =
              cart.find(
                (item) =>
                  item.id === dish.id
              );

            return (
              <View
                key={dish.id}
                style={styles.dishCard}
              >
                <View
                  style={{ flex: 1 }}
                >
                  <Text
                    style={
                      styles.dishName
                    }
                  >
                    {dish.name}
                  </Text>

                  <Text
                    style={
                      styles.price
                    }
                  >
                    ₹{dish.price}
                  </Text>

                  <View
                    style={
                      styles.discount
                    }
                  >
                    <Text
                      style={
                        styles.discountText
                      }
                    >
                      {
                        dish.discount
                      }
                    </Text>
                  </View>
                </View>

                {/* Quantity */}

                {!cartItem ? (
                  <TouchableOpacity
                    style={
                      styles.addButton
                    }
                    onPress={() =>
                      addToCart({
                        id: dish.id,
                        name: dish.name,
                        price:
                          dish.price,
                        quantity: 1,
                      })
                    }
                  >
                    <Text
                      style={
                        styles.addText
                      }
                    >
                      ADD
                    </Text>
                  </TouchableOpacity>
                ) : (
                  <View
                    style={
                      styles.qtyRow
                    }
                  >
                    <TouchableOpacity
                      style={
                        styles.qtyButton
                      }
                      onPress={() =>
                        decreaseQuantity(
                          dish.id
                        )
                      }
                    >
                      <Text
                        style={
                          styles.qtyText
                        }
                      >
                        -
                      </Text>
                    </TouchableOpacity>

                    <Text
                      style={
                        styles.quantity
                      }
                    >
                      {
                        cartItem.quantity
                      }
                    </Text>

                    <TouchableOpacity
                      style={
                        styles.qtyButton
                      }
                      onPress={() =>
                        increaseQuantity(
                          dish.id
                        )
                      }
                    >
                      <Text
                        style={
                          styles.qtyText
                        }
                      >
                        +
                      </Text>
                    </TouchableOpacity>
                  </View>
                )}
              </View>
            );
          }
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff0f6",
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  notFound: {
    fontSize: 24,
    fontWeight: "700",
  },

  banner: {
    width: "100%",
    height: 280,
  },

  infoContainer: {
    padding: 18,
  },

  name: {
    fontSize: 32,
    fontWeight: "700",
    color: "#ff4fa3",
  },

  category: {
    marginTop: 8,
    color: "#666",
    fontSize: 16,
  },

  row: {
    flexDirection: "row",
    gap: 18,
    marginTop: 12,
  },

  meta: {
    fontWeight: "700",
    fontSize: 15,
  },

  menuTitle: {
    fontSize: 26,
    fontWeight: "700",
    paddingHorizontal: 18,
    marginBottom: 18,
    color: "#111",
  },

  dishCard: {
    backgroundColor: "#fff",
    marginHorizontal: 16,
    marginBottom: 14,
    borderRadius: 18,
    padding: 16,

    flexDirection: "row",
    justifyContent:
      "space-between",

    alignItems: "center",
  },

  dishName: {
    fontSize: 18,
    fontWeight: "700",
  },

  price: {
    marginTop: 8,
    color: "#444",
    fontSize: 15,
  },

  discount: {
    backgroundColor: "#16a34a",
    marginTop: 10,
    alignSelf: "flex-start",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
  },

  discountText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 12,
  },

  addButton: {
    backgroundColor: "#ff4fa3",
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 12,
  },

  addText: {
    color: "#fff",
    fontWeight: "700",
  },

  qtyRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  qtyButton: {
    backgroundColor: "#16a34a",
    width: 34,
    height: 34,
    borderRadius: 10,

    justifyContent: "center",
    alignItems: "center",
  },

  qtyText: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "700",
  },

  quantity: {
    marginHorizontal: 14,
    fontSize: 18,
    fontWeight: "700",
  },
});