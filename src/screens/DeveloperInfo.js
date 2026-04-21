import React, { useLayoutEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
} from "react-native";

const developers = [
  {
    name: "Gabriel Magalhães",
    ra: "1137910",
  }
];

export default function DeveloperInfo({ navigation }) {
  useLayoutEffect(() => {
    navigation.setOptions({
      headerTitle: "Sobre o Projeto",
      headerAlign: "center",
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

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.teamSection}>
          <Text style={styles.sectionTitle}>Equipe de Desenvolvimento</Text>

          {developers.map((dev, index) => (
            <View key={index} style={styles.devCard}>
              <View style={styles.devHeader}>
                <Text style={styles.devName}>{dev.name}</Text>
                <Text style={styles.devRa}>RA: {dev.ra}</Text>
              </View>
            </View>
          ))}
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

  scrollContent: {
    padding: 16,
    paddingBottom: 30,
  },

  header: {
    backgroundColor: "#1E1E1E",
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#333",
  },

  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#BB86FC",
    marginBottom: 10,
  },

  description: {
    fontSize: 14,
    color: "#CCC",
    lineHeight: 20,
    textAlign: "justify",
  },

  teamSection: {
    marginTop: 10,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#BB86FC",
    marginBottom: 12,
  },

  devCard: {
    backgroundColor: "#1E1E1E",
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#333",
  },

  devHeader: {
    flexDirection: "column",
  },

  devName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#FFF",
  },

  devRa: {
    fontSize: 13,
    color: "#BB86FC",
    marginTop: 4,
  },
});