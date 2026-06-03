import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Image } from "react-native";
import { useNavigation } from "@react-navigation/native";
import styles from "./style";

const Login = () => {
  const navigation = useNavigation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (!email || !password) {
      alert("Please enter both email and password.");
      return;
    }

    alert("Login Successful!");
    navigation.navigate("MainScreen");
  };

  return (
    <View style={[styles.container, { justifyContent: "center" }]}>
      
      <Image
        source={require("./images/logo.jpg")}
        style={styles.logo}
      />

      <Text style={styles.title}>Log In</Text>

      <View style={styles.form}>
        <TextInput
          style={styles.input}
          placeholder="Email"
          placeholderTextColor="#888"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
        />

        <TextInput
          style={styles.input}
          placeholder="Password"
          placeholderTextColor="#888"
          secureTextEntry={true}
          value={password}
          onChangeText={setPassword}
        />

        <TouchableOpacity
          onPress={() => alert("Password recovery not implemented yet")}
        >
          <Text style={styles.linkText}>Forgot Password?</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.primaryButton} onPress={handleLogin}>
          <Text style={styles.primaryButtonText}>Login</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.outlinedButton}
          onPress={() => navigation.navigate("SignUp")}
        >
          <Text style={styles.outlinedButtonText}>Create an Account</Text>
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
    </View>
  );
};

export default Login;