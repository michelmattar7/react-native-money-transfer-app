import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity } from "react-native";
import QRCode from "react-native-qrcode-svg";
import styles from "./style";

export default function ReceiveMoney() {
  const [amount, setAmount] = useState("");
  const [showQR, setShowQR] = useState(false);

  const receiverID = "swiftpay-user-001";

  const generateQRData = () => {
    return JSON.stringify({
      payTo: receiverID,
      amount: amount ? Number(amount) : null,
      type: "receive-payment",
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Receive Money</Text>

      <View style={styles.formCard}>
        <Text style={styles.inputLabel}>Enter Amount (Optional)</Text>

        <TextInput
          style={styles.input}
          placeholder="Amount"
          keyboardType="numeric"
          value={amount}
          onChangeText={setAmount}
        />
      </View>

      <TouchableOpacity
        style={styles.primaryButton}
        onPress={() => setShowQR(true)}
      >
        <Text style={styles.primaryButtonText}>Generate QR Code</Text>
      </TouchableOpacity>

      {showQR && (
        <View style={{ marginTop: 35, alignItems: "center" }}>
          <Text style={styles.subtitle}>Show this QR to the sender</Text>

          <QRCode
            value={generateQRData()}
            size={220}
          />

          <Text style={[styles.subtitle, { marginTop: 10, fontSize: 14 }]}>
            Receiver ID: {receiverID}
          </Text>

        </View>
      )}
    </View>
  );
}