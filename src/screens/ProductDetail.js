import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  Image,
  ActivityIndicator,
  TouchableOpacity,
  SafeAreaView,
  Alert,
} from "react-native";
import React, { useState, useEffect, useLayoutEffect } from "react";
import { getProductById } from "../services/productService";
import { Ionicons } from "@expo/vector-icons";

export default function ProductDetail({ navigation, route }) {
  const { id } = route.params;
  const [loading, setLoading] = useState(false);
  const [item, setItem] = useState(null);

  useLayoutEffect(() => {
    navigation.setOptions({
      headerTitleAlign: "center",
      headerStyle: {
        backgroundColor: "#121212",
        elevation: 0,
        shadowOpacity: 0,
      },
      headerTintColor: "#BB86FC",
      headerTitleStyle: {
        fontWeight: "bold",
        fontSize: 18,
      },
    });
  }, [navigation]);

  useEffect(() => {
    getItem();
  }, []);

  async function getItem() {
    setLoading(true);
    try {
      const response = await getProductById(id);
      if (response.success) {
        setItem(response.data);
      } else {
        Alert.alert("Erro", "Não foi possível carregar os detalhes do produto.");
      }
    } catch (error) {
      console.error(error);
      Alert.alert("Erro", "Ocorreu um erro inesperado.");
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#BB86FC" />
      </View>
    );
  }

  if (!item) {
    return (
      <View style={styles.centered}>
        <Text style={{ color: "#FFF" }}>Produto não encontrado</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.imageContainer}>
          <Image
            style={styles.image}
            source={{ uri: item.image }}
            resizeMode="contain"
          />
        </View>

        <View style={styles.body}>
          <View style={styles.categoryBadge}>
            <Text style={styles.categoryText}>{item.category}</Text>
          </View>

          <Text style={styles.title}>{item.title}</Text>

          <View style={styles.ratingRow}>
            <View style={styles.stars}>
              <Ionicons name="star" size={16} color="#FFD700" />
              <Text style={styles.ratingValue}>{item.rating?.rate}</Text>
            </View>
            <Text style={styles.reviewCount}>({item.rating?.count} avaliações)</Text>
          </View>

          <View style={styles.priceRow}>
            <Text style={styles.price}>R$ {item.price?.toFixed(2)}</Text>
          </View>

          <View style={styles.divider} />

          <Text style={styles.sectionTitle}>Descrição</Text>
          <Text style={styles.description}>{item.description}</Text>

          <View style={styles.divider} />

          <TouchableOpacity style={styles.buyButton} activeOpacity={0.8}>
            <Ionicons name="cart-outline" size={24} color="#FFF" />
            <Text style={styles.buyButtonText}>Comprar agora</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#121212",
  },
  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#121212",
  },
  imageContainer: {
    width: "100%",
    height: 300,
    backgroundColor: "#FFF",
    padding: 20,
  },
  image: {
    width: "100%",
    height: "100%",
  },
  body: {
    padding: 20,
  },
  categoryBadge: {
    alignSelf: "flex-start",
    backgroundColor: "#BB86FC33",
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 20,
    marginBottom: 12,
  },
  categoryText: {
    color: "#BB86FC",
    fontSize: 12,
    fontWeight: "bold",
    textTransform: "uppercase",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#E0E0E0",
    marginBottom: 10,
  },
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
  },
  stars: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#1E1E1E",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    marginRight: 10,
  },
  ratingValue: {
    color: "#FFD700",
    fontWeight: "bold",
    marginLeft: 4,
  },
  reviewCount: {
    color: "#888",
    fontSize: 13,
  },
  priceRow: {
    marginBottom: 20,
  },
  price: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#BB86FC",
  },
  divider: {
    height: 1,
    backgroundColor: "#333",
    marginVertical: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#E0E0E0",
    marginBottom: 10,
  },
  description: {
    fontSize: 15,
    color: "#B0B0B0",
    lineHeight: 24,
    textAlign: "justify",
  },
  buyButton: {
    flexDirection: "row",
    backgroundColor: "#3700B3",
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 10,
    marginBottom: 30,
  },
  buyButtonText: {
    color: "#FFF",
    fontSize: 18,
    fontWeight: "bold",
    marginLeft: 10,
  },
});
