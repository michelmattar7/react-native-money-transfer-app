import React from "react";
import { View, Text, TouchableOpacity, FlatList, ImageBackground } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import styles from "./style";

const MainScreen = () => {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.title}>Dashboard</Text>

        
      </View>
      <View style={styles.balanceCard}>
        <Text style={styles.balanceLabel}>Current Balance</Text>
        <Text style={styles.balanceAmount}>$1,250.00</Text>
      </View>

      <View style={styles.actionRow}>
        <TouchableOpacity
          style={styles.primaryButton}
          
          onPress={() => navigation.navigate("SendMoney")}
        >
          <Ionicons name="arrow-up-circle-outline" size={22} color="white" />
          <Text style={styles.primaryButtonText}>Send</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.primaryButton}
          onPress={() => navigation.navigate("ReceiveMoney")}
        >
          <Ionicons name="arrow-down-circle-outline" size={22} color="white" />
          <Text style={styles.primaryButtonText}>Receive</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.primaryButton}
          onPress={() => navigation.navigate("Transactions")}
        >
          <Ionicons name="time-outline" size={22} color="white" />
          <Text style={styles.primaryButtonText}>History</Text>
        </TouchableOpacity>

         <TouchableOpacity
                style={{ marginTop: 15 }}
                onPress={() => navigation.navigate("ContactUs")}
              >
                <Text style={{ color: "#080808ff", fontWeight: "600" }}>
                  Need Help? Contact Support
                </Text>
              </TouchableOpacity>
      </View>
    </View>
  );
};

export default MainScreen;
