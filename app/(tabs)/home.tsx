import { useState } from "react";
import { router } from "expo-router";

import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
  TextInput,
  Modal,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import { restaurants } from "../../data/restaurants";

const locations = [
  "Pune, Maharashtra",
  "Mumbai, Maharashtra",
  "Delhi, India",
  "Bangalore, Karnataka",
  "Hyderabad, Telangana",
  "Chennai, Tamil Nadu",
];

export default function HomeScreen() {
  const [location, setLocation] = useState(
    "Pune, Maharashtra"
  );

  const [modalVisible, setModalVisible] =
    useState(false);

  const [searchLocation, setSearchLocation] =
    useState("");

  const [searchFood, setSearchFood] =
    useState("");

  const filteredLocations = locations.filter(
    (item) =>
      item
        .toLowerCase()
        .includes(searchLocation.toLowerCase())
  );

  const filteredRestaurants = restaurants.filter(
    (restaurant) => {
      const search =
        searchFood.toLowerCase();

      const matchesSearch =
        restaurant.name
          .toLowerCase()
          .includes(search) ||

        restaurant.category
          .toLowerCase()
          .includes(search) ||

        restaurant.menu.some((dish) =>
          dish.name
            .toLowerCase()
            .includes(search)
        );

      const matchesLocation =
        restaurant.city === location;

      return (
        matchesSearch &&
        matchesLocation
      );
    }
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}

      <TouchableOpacity
        style={styles.header}
        onPress={() =>
          setModalVisible(true)
        }
      >
        <View>
          <Text
            style={
              styles.locationLabel
            }
          >
            Deliver to
          </Text>

          <Text style={styles.location}>
            {location} ▼
          </Text>
        </View>
      </TouchableOpacity>

      {/* Search */}

      <View
        style={styles.searchContainer}
      >
        <TextInput
          placeholder="Search dishes or restaurants"
          placeholderTextColor="#888"
          style={styles.searchInput}
          value={searchFood}
          onChangeText={setSearchFood}
        />
      </View>

      {/* Restaurant List */}

      <FlatList
        data={filteredRestaurants}
        keyExtractor={(item) =>
          item.id
        }
        showsVerticalScrollIndicator={
          false
        }
        contentContainerStyle={{
          paddingBottom: 120,
        }}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() =>
              router.push({
                pathname:
                  "/(restaurant)/[id]",

                params: {
                  id: item.id,
                },
              })
            }
          >
            <Image
              source={{
                uri: item.image,
              }}
              style={styles.image}
            />

            {/* Discount */}

            <View
              style={styles.discountBadge}
            >
              <Text
                style={
                  styles.discountText
                }
              >
                UP TO 40% OFF
              </Text>
            </View>

            <View
              style={styles.cardContent}
            >
              <View style={styles.row}>
                <Text
                  style={styles.name}
                >
                  {item.name}
                </Text>

                <View
                  style={
                    styles.ratingContainer
                  }
                >
                  <Text
                    style={styles.rating}
                  >
                    {item.rating}
                  </Text>
                </View>
              </View>

              <Text
                style={styles.category}
              >
                {item.category}
              </Text>

              <Text
                style={styles.dishes}
              >
                {item.menu
                  .slice(0, 3)
                  .map(
                    (dish) =>
                      dish.name
                  )
                  .join(" • ")}
              </Text>

              <Text style={styles.time}>
                ⏱ {item.time}
              </Text>
            </View>
          </TouchableOpacity>
        )}
      />

      {/* Location Modal */}

      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent
      >
        <View
          style={styles.modalOverlay}
        >
          <View
            style={
              styles.modalContainer
            }
          >
            <Text
              style={styles.modalTitle}
            >
              Select Location
            </Text>

            <TextInput
              placeholder="Search location"
              placeholderTextColor="#888"
              style={styles.modalInput}
              value={searchLocation}
              onChangeText={
                setSearchLocation
              }
            />

            <FlatList
              data={filteredLocations}
              keyExtractor={(item) =>
                item
              }
              renderItem={({
                item,
              }) => (
                <TouchableOpacity
                  style={
                    styles.locationItem
                  }
                  onPress={() => {
                    setLocation(item);

                    setModalVisible(
                      false
                    );

                    setSearchLocation(
                      ""
                    );
                  }}
                >
                  <Text
                    style={
                      styles.locationItemText
                    }
                  >
                    {item}
                  </Text>
                </TouchableOpacity>
              )}
            />
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff0f6",
    paddingHorizontal: 16,
  },

  header: {
    marginTop: 10,
    marginBottom: 20,
  },

  locationLabel: {
    fontSize: 12,
    color: "#666",
  },

  location: {
    fontSize: 24,
    fontWeight: "700",
    color: "#ff4fa3",
  },

  searchContainer: {
    marginBottom: 20,
  },

  searchInput: {
    backgroundColor: "#fff",
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 14,
    fontSize: 15,
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 22,
    marginBottom: 18,
    overflow: "hidden",
  },

  image: {
    width: "100%",
    height: 220,
  },

  discountBadge: {
    position: "absolute",
    top: 16,
    left: 16,
    backgroundColor: "#16a34a",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,
  },

  discountText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 12,
  },

  cardContent: {
    padding: 16,
  },

  row: {
    flexDirection: "row",
    justifyContent:
      "space-between",

    alignItems: "center",
  },

  name: {
    fontSize: 22,
    fontWeight: "700",
    color: "#111",
    flex: 1,
  },

  ratingContainer: {
    backgroundColor: "#16a34a",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
  },

  rating: {
    color: "#fff",
    fontWeight: "700",
  },

  category: {
    marginTop: 8,
    color: "#666",
  },

  dishes: {
    marginTop: 10,
    color: "#444",
  },

  time: {
    marginTop: 10,
    color: "#111",
    fontWeight: "600",
  },

  modalOverlay: {
    flex: 1,
    backgroundColor:
      "rgba(0,0,0,0.4)",

    justifyContent: "flex-end",
  },

  modalContainer: {
    backgroundColor: "#fff",
    padding: 20,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    maxHeight: "70%",
  },

  modalTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: "#ff4fa3",
    marginBottom: 16,
  },

  modalInput: {
    backgroundColor: "#f5f5f5",
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 12,
    marginBottom: 16,
  },

  locationItem: {
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },

  locationItemText: {
    fontSize: 16,
    fontWeight: "600",
  },
});