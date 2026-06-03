import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Image} from "react-native";
import { useNavigation } from "@react-navigation/native";
import styles from "./style";
import { ScrollView } from "react-native";

const SignUp = () => {
  const navigation = useNavigation();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = () => {
    if (!name || !phone || !email || !password) {
      alert("Please fill in all fields.");
      return;
    }

    alert("Account created successfully!");
    navigation.navigate("MainScreen");
  };

  return (
    <ScrollView>
    <View style={[styles.container, { justifyContent: "center" }]}>
      
      <Image 
        source={require("./images/logo.jpg")}
        style={styles.logo}
      />

      <Text style={styles.title}>Create Account</Text>

      <View style={styles.form}>

        <TextInput
          style={styles.input}
          placeholder="Full Name"
          placeholderTextColor="#888"
          value={name}
          onChangeText={setName}
        />

        <TextInput
          style={styles.input}
          placeholder="Phone Number"
          placeholderTextColor="#888"
          value={phone}
          onChangeText={setPhone}
          keyboardType="phone-pad"
        />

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

        <TouchableOpacity style={styles.primaryButton} onPress={handleSubmit}>
          <Text style={styles.primaryButtonText}>Sign Up</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.outlinedButton}
          onPress={() => navigation.navigate("Login")}
        >
          <Text style={styles.outlinedButtonText}>Already have an account?</Text>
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
    </ScrollView>
  );
};

export default SignUp;
