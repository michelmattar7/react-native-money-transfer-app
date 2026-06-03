import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity} from "react-native";
import { useNavigation } from "@react-navigation/native";
import styles from "./style";

export default function SendMoney() {
  const navigation = useNavigation();

  const [receiver, setReceiver] = useState("");
  const [amount, setAmount] = useState("");
  const [note, setNote] = useState("");


  const handleTransfer = () => {
    if (!receiver || !amount || !note) {
      alert("Error! Please fill in all fields.");
    }
    else {
       alert("Success!", "Transfer Completed Successfully!");
        navigation.navigate("Transactions");
    }
  } 


  return (
    <View style={styles.container}>
      <Text style={styles.title}>Send Money</Text>

      <View style={styles.formCard}>
        <Text style={styles.inputLabel}>Recipient</Text>
        <TextInput
          style={styles.input}
          placeholder="Phone, Email, or User ID"
          value={receiver}
          onChangeText={setReceiver}
        />

        <Text style={styles.inputLabel}>Amount</Text>
        <TextInput
          style={styles.input}
          placeholder="Amount"
          keyboardType="numeric"
          value={amount}
          onChangeText={setAmount}
        />

        <Text style={styles.inputLabel}>Note</Text>
        <TextInput
          style={styles.input}
          placeholder="Add a note"
          value={note}
          onChangeText={setNote}
        />
      </View>

      <TouchableOpacity style={styles.primaryButton} onPress={handleTransfer}>
        <Text style={styles.primaryButtonText}>Confirm Transfer</Text>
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
}