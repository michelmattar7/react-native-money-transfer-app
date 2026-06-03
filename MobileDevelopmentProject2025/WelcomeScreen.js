import React from "react";
import { View, Text, TouchableOpacity, Image } from "react-native";
import styles from "./style";
import { useNavigation } from "@react-navigation/native";

const WelcomeScreen = () => {
  const navigation = useNavigation();

  return (
    <View style={[styles.container, { justifyContent: "center" }]}>
      <Image
        source={require("./images/logo.jpg")}
        style={styles.logo}
      />

      <Text style={styles.title}>Welcome to SwiftPay</Text>
      <Text style={styles.subtitle}>
        Fast, secure, and easy money transfers anytime, anywhere.
      </Text>

      <TouchableOpacity
        style={styles.primaryButton}
        onPress={() => navigation.navigate("SignUp")}
      >
        <Text style={styles.primaryButtonText}>Sign Up</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.outlinedButton}
        onPress={() => navigation.navigate("Login")}
      >
        <Text style={styles.outlinedButtonText}>Login</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={{ marginTop: 15 }}
        onPress={() => navigation.navigate("ContactUs")}
      >
        <Text style={{ color: "#0070BA", fontWeight: "600" }}>
          Need Help? Contact Support
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default WelcomeScreen;