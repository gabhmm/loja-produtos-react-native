import { useState, useEffect, useLayoutEffect, useCallback } from "react";
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  Image,
  FlatList,
  TouchableOpacity,
  Alert,
  RefreshControl,
  ScrollView,
} from "react-native";
import { getProducts, getProductsByCategory } from "../services/productService";
import { Ionicons } from "@expo/vector-icons";

const categories = [
  { value: "electronics", label: "Eletrônicos" },
  { value: "jewelery", label: "Joias" },
  { value: "men's clothing", label: "Masculino" },
  { value: "women's clothing", label: "Feminino" },
];

export default function ProductList({ navigation }) {
  const [loading, setLoading] = useState(false);
  const [items, setItems] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);

  useLayoutEffect(() => {
    navigation.setOptions({
      headerTitle: "Loja de Produtos",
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
      headerLeft: () => (
        <TouchableOpacity style={styles.headerButton} onPress={handleLogout}>
          <Ionicons name="log-out-outline" size={24} color="#BB86FC" />
          <Text style={styles.headerButtonText}>Sair</Text>
        </TouchableOpacity>
      ),
      headerRight: () => (
        <TouchableOpacity
          style={styles.headerButton}
          onPress={() => navigation.navigate("DeveloperInfo")}
        >
          <Ionicons name="people-outline" size={24} color="#BB86FC" />
          <Text style={styles.headerButtonText}>Grupo</Text>
        </TouchableOpacity>
      ),
    });
  }, [navigation]);

  useEffect(() => {
    getItems();
  }, []);

  const handleLogout = () => {
    navigation.reset({
      index: 0,
      routes: [{ name: "Login" }],
    });
  };

  async function getItems(isRefresh = false) {
    if (isRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }

    try {
      const response = await getProducts();

      if (response.success) {
        setItems(response.data || []);
        setSelectedCategory(null);
      } else {
        Alert.alert("Erro", response.error);
      }
    } catch (error) {
      Alert.alert("Erro", "Não foi possível carregar os produtos.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }

  async function handleFilter(category) {
    setSelectedCategory(category);
    setLoading(true);

    try {
      const response = await getProductsByCategory(category);

      if (response.success) {
        setItems(response.data);
      } else {
        Alert.alert("Erro", response.error);
      }
    } catch (error) {
      Alert.alert("Erro", "Falha ao aplicar filtro.");
    } finally {
      setLoading(false);
    }
  }

  function clearFilter() {
    setSelectedCategory(null);
    getItems();
  }

  const onRefresh = () => {
    if (selectedCategory) {
      handleFilter(selectedCategory);
    } else {
      getItems(true);
    }
  };

  const renderProduct = useCallback(({ item }) => {
    return (
      <TouchableOpacity
        style={styles.card}
        onPress={() =>
          navigation.navigate("ProductDetail", {
            id: item.id,
          })
        }
      >
        <View style={styles.imageContainer}>
          <Image
            style={styles.cardImage}
            source={{ uri: item.imageUrl }}
            resizeMode="contain"
          />
        </View>

        <View style={styles.cardBody}>
          <Text style={styles.cardTitle} numberOfLines={2}>
            {item.title}
          </Text>

          <Text style={styles.cardPrice}>
            {item.price ? `R$ ${item.price.toFixed(2)}` : "Sem preço"}
          </Text>

          <View style={styles.buyButton}>
            <Text style={styles.buyButtonText}>Ver Detalhes</Text>
          </View>
        </View>
      </TouchableOpacity>
    );
  }, []);

  if (loading && items.length === 0) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#BB86FC" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.categoryContainer}
      >
        <TouchableOpacity
          style={[
            styles.categoryButton,
            selectedCategory === null && styles.categoryActive,
          ]}
          onPress={clearFilter}
        >
          <Text style={styles.categoryText}>Todos</Text>
        </TouchableOpacity>

        {categories.map((cat) => (
          <TouchableOpacity
            key={cat.value}
            style={[
              styles.categoryButton,
              selectedCategory === cat.value && styles.categoryActive,
            ]}
            onPress={() => handleFilter(cat.value)}
          >
            <Text style={styles.categoryText}>{cat.label}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <FlatList
        key="2-columns"
        data={items}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderProduct}
        numColumns={2}
        contentContainerStyle={styles.listContent}
        columnWrapperStyle={styles.columnWrapper}
        showsVerticalScrollIndicator={false}
        initialNumToRender={6}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        ListEmptyComponent={
          <View style={styles.centerContainer}>
            <Text style={{ color: "#E0E0E0" }}>
              Nenhum produto encontrado
            </Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#121212",
  },

  categoryContainer: {
    paddingHorizontal: 10,
    marginVertical: 10,
  },

  categoryButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: "#1E1E1E",
    borderRadius: 20,
    marginRight: 8,
  },

  categoryActive: {
    backgroundColor: "#BB86FC",
  },

  categoryText: {
    color: "#FFF",
    fontSize: 12,
  },

  centerContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#121212",
  },

  headerButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
  },

  headerButtonText: {
    color: "#BB86FC",
    marginLeft: 4,
    fontSize: 12,
    fontWeight: "600",
  },

  listContent: {
    padding: 10,
  },

  columnWrapper: {
    justifyContent: "space-between",
  },

  card: {
    backgroundColor: "#1E1E1E",
    width: "48%",
    borderRadius: 12,
    marginBottom: 15,
    overflow: "hidden",
    elevation: 5,
    borderWidth: 1,
    borderColor: "#333",
  },

  imageContainer: {
    width: "100%",
    height: 150,
    backgroundColor: "#FFF",
    padding: 10,
  },

  cardImage: {
    width: "100%",
    height: "100%",
  },

  cardBody: {
    padding: 12,
  },

  cardTitle: {
    fontSize: 14,
    fontWeight: "500",
    color: "#E0E0E0",
    marginBottom: 8,
    height: 40,
  },

  cardPrice: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#BB86FC",
    marginBottom: 10,
  },

  buyButton: {
    backgroundColor: "#3700B3",
    paddingVertical: 8,
    borderRadius: 6,
    alignItems: "center",
  },

  buyButtonText: {
    color: "#FFF",
    fontSize: 12,
    fontWeight: "bold",
  },
});