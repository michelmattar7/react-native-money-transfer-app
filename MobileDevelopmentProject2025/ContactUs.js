import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
} from "react-native";

export default function ContactUs() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = () => {
    if (!name || !email || !message) {
      alert("Please fill all fields before submitting.");
    } else {
      alert("Your message has been sent successfully!");
    }
  };

  return (
    <ScrollView
      contentContainerStyle={{
        flexGrow: 1,
        padding: 20,
        backgroundColor: "#f9f9f9",
      }}
    >
      <Text
        style={{
          fontSize: 22,
          fontWeight: "bold",
          textAlign: "center",
          marginBottom: 20,
        }}
      >
        Support & Contact
      </Text>

      <Text style={{ fontWeight: "600" }}>Name</Text>
      <TextInput
        style={{
          borderWidth: 1,
          borderColor: "#ccc",
          borderRadius: 8,
          padding: 10,
          marginBottom: 10,
          backgroundColor: "#fff",
        }}
        value={name}
        onChangeText={setName}
        placeholder="Enter your name"
      />

      <Text style={{ fontWeight: "600" }}>Email</Text>
      <TextInput
        style={{
          borderWidth: 1,
          borderColor: "#ccc",
          borderRadius: 8,
          padding: 10,
          marginBottom: 10,
          backgroundColor: "#fff",
        }}
        value={email}
        onChangeText={setEmail}
        placeholder="Enter your email"
        keyboardType="email-address"
      />

      <Text style={{ fontWeight: "600" }}>Message</Text>
      <TextInput
        style={{
          borderWidth: 1,
          borderColor: "#ccc",
          borderRadius: 8,
          padding: 10,
          height: 100,
          textAlignVertical: "top",
          backgroundColor: "#fff",
        }}
        value={message}
        onChangeText={setMessage}
        placeholder="Enter your message"
        multiline
      />

      <TouchableOpacity
        style={{
          backgroundColor: "#007AFF",
          padding: 15,
          borderRadius: 10,
          alignItems: "center",
          marginTop: 10,
        }}
        onPress={handleSubmit}
      >
        <Text style={{ color: "#fff", fontWeight: "600" }}>Send Message</Text>
      </TouchableOpacity>
      <View style={{ marginTop: 30 }}>
        <Text style={{ fontSize: 18, fontWeight: "bold", marginBottom: 10 }}>
          FAQ
        </Text>

        <Text style={{ fontWeight: "600" }}>
          Q: How do I reset my password?
        </Text>
        <Text style={{ marginBottom: 10 }}>
          A: Go to the Login screen and tap “Forgot Password”.
        </Text>

        <Text style={{ fontWeight: "600" }}>
          Q: How long do transfers take?
        </Text>
        <Text style={{ marginBottom: 10 }}>
          A: Usually transfers are instant, but may take up to 24 hours.
        </Text>
      </View>

      <View style={{ marginTop: 30 }}>
        <Text style={{ fontSize: 18, fontWeight: "bold", marginBottom: 10 }}>
          Customer Service
        </Text>
        <Text>📞 +961 81 275 209</Text>
        <Text>📞 +961 71 536 196 </Text>
        <Text>📧 support@swiftpay.com</Text>
      </View>
      <View style={{ marginTop: 20 }}>
        <TouchableOpacity>
          <Text
            style={{ color: "#007AFF", textDecorationLine: "underline" }}
          >
            Privacy Policy
          </Text>
        </TouchableOpacity>

        <TouchableOpacity>
          <Text
            style={{
              color: "#007AFF",
              textDecorationLine: "underline",
              marginTop: 5,
            }}
          >
            Terms of Service
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}