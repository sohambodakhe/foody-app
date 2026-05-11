import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import { useState } from "react";

import { useCartStore } from "../store/cartStore";

export default function CartScreen() {
  const {
    cart,
    increaseQuantity,
    decreaseQuantity,
    clearCart,
  } = useCartStore();

  const [orderPlaced, setOrderPlaced] =
    useState(false);

  const [deliveryTime] = useState(
    Math.floor(Math.random() * 20) + 20
  );

  const total = cart.reduce(
    (acc, item) =>
      acc + item.price * item.quantity,

    0
  );

  const placeOrder = () => {
    setOrderPlaced(true);

    setTimeout(() => {
      clearCart();
    }, 2000);
  };

  if (orderPlaced) {
    return (
      <SafeAreaView
        style={styles.center}
      >
        <Text style={styles.success}>
          Order Placed 🎉
        </Text>

        <Text style={styles.delivery}>
          Delivery in {deliveryTime} mins
        </Text>

        <Text style={styles.cod}>
          Payment Mode:
          Cash On Delivery
        </Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView
      style={styles.container}
    >
      <Text style={styles.title}>
        Your Cart
      </Text>

      <FlatList
        data={cart}
        keyExtractor={(item) =>
          item.id
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View>
              <Text style={styles.name}>
                {item.name}
              </Text>

              <Text style={styles.price}>
                ₹{item.price}
              </Text>
            </View>

            <View style={styles.qtyRow}>
              <TouchableOpacity
                style={styles.qtyButton}
                onPress={() =>
                  decreaseQuantity(
                    item.id
                  )
                }
              >
                <Text
                  style={styles.qtyText}
                >
                  -
                </Text>
              </TouchableOpacity>

              <Text
                style={styles.quantity}
              >
                {item.quantity}
              </Text>

              <TouchableOpacity
                style={styles.qtyButton}
                onPress={() =>
                  increaseQuantity(
                    item.id
                  )
                }
              >
                <Text
                  style={styles.qtyText}
                >
                  +
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />

      <View style={styles.bottom}>
        <Text style={styles.total}>
          Total: ₹{total}
        </Text>

        <Text style={styles.cod}>
          Payment: Cash On Delivery
        </Text>

        <TouchableOpacity
          style={styles.orderButton}
          onPress={placeOrder}
        >
          <Text style={styles.orderText}>
            Place Order
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff0f6",
    padding: 16,
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff0f6",
  },

  success: {
    fontSize: 32,
    fontWeight: "700",
    color: "#16a34a",
  },

  delivery: {
    marginTop: 14,
    fontSize: 20,
  },

  cod: {
    marginTop: 10,
    fontSize: 16,
    color: "#444",
  },

  title: {
    fontSize: 30,
    fontWeight: "700",
    marginBottom: 20,
    color: "#ff4fa3",
  },

  card: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 16,
    marginBottom: 14,

    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  name: {
    fontSize: 18,
    fontWeight: "600",
  },

  price: {
    marginTop: 8,
    color: "#666",
  },

  qtyRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  qtyButton: {
    backgroundColor: "#16a34a",
    width: 34,
    height: 34,
    borderRadius: 8,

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

  bottom: {
    marginTop: 20,
  },

  total: {
    fontSize: 24,
    fontWeight: "700",
    color: "#ff4fa3",
  },

  orderButton: {
    backgroundColor: "#16a34a",
    padding: 18,
    borderRadius: 14,
    marginTop: 16,
    alignItems: "center",
  },

  orderText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
  },
});