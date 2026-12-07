import React from "react";
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";

export default function App() {
  const categories = [
    "Jobs",
    "Mini Resumes",
    "Buy & Sell",
    "Services",
    "Rentals",
    "Community Events",
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <Text style={styles.logo}>JayBird C.L</Text>

        <Text style={styles.tagline}>
          Local Work. Local People. No Middlemen.
        </Text>

        <Text style={styles.description}>
          Community classifieds, local jobs, mini resumes, and local services
          without the spam, endless applications, or third-party redirects.
        </Text>

        <View style={styles.categoryContainer}>
          {categories.map((item) => (
            <TouchableOpacity key={item} style={styles.card}>
              <Text style={styles.cardText}>{item}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Recent Listings</Text>

        <View style={styles.listing}>
          <Text style={styles.listingTitle}>Lawn Care Needed</Text>
          <Text style={styles.listingText}>
            Weekly lawn service needed in local area.
          </Text>
        </View>

        <View style={styles.listing}>
          <Text style={styles.listingTitle}>
            Experienced Welder Available
          </Text>
          <Text style={styles.listingText}>
            View mini resume and contact directly.
          </Text>
        </View>

        <View style={styles.listing}>
          <Text style={styles.listingTitle}>Yard Sale Saturday</Text>
          <Text style={styles.listingText}>
            Community event listing.
          </Text>
        </View>

        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Post New Listing</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0d1117",
  },

  logo: {
    color: "#58a6ff",
    fontSize: 32,
    textAlign: "center",
    marginTop: 20,
    fontWeight: "bold",
  },

  tagline: {
    color: "#ffffff",
    fontSize: 18,
    textAlign: "center",
    marginTop: 10,
  },

  description: {
    color: "#8b949e",
    textAlign: "center",
    margin: 20,
    lineHeight: 22,
  },

  categoryContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
  },

  card: {
    backgroundColor: "#161b22",
    width: "42%",
    padding: 15,
    margin: 8,
    borderRadius: 12,
  },

  cardText: {
    color: "#ffffff",
    textAlign: "center",
    fontWeight: "600",
  },

  sectionTitle: {
    color: "#58a6ff",
    fontSize: 24,
    marginLeft: 20,
    marginTop: 25,
    marginBottom: 10,
  },

  listing: {
    backgroundColor: "#161b22",
    marginHorizontal: 15,
    marginVertical: 6,
    padding: 15,
    borderRadius: 10,
  },

  listingTitle: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 5,
  },

  listingText: {
    color: "#c9d1d9",
  },

  button: {
    backgroundColor: "#238636",
    margin: 20,
    padding: 15,
    borderRadius: 12,
  },

  buttonText: {
    color: "#ffffff",
    textAlign: "center",
    fontSize: 18,
    fontWeight: "bold",
  },
});
