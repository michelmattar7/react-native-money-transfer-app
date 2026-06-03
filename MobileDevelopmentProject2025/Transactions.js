import React, { useEffect, useState } from "react";
import { View, Text, ActivityIndicator, FlatList, SafeAreaView, TouchableOpacity} from "react-native";
import styles from "./style";
import { ScrollView } from "react-native-web";

 const Transactions = () => {
     const [Users, setUsers] = useState([]);
     const [Error, setError] = useState(null);
     const [loading,setLoading]= useState(false);
     const loadData = async () => {
         try{
         setLoading(true);    
         const result = await fetch("http://localhost/Transactions.json");
         const data = await result.json();
         setUsers(data);
         }catch(error){
             setError("Request failed");
             console.log(error);
         }finally{
             setLoading(false);     
         }
     }
 
     const renderUser = ( {item}) => {
     return(
         <View style={styles.transactionItem}>
              <View>
                <Text style={styles.transactionName}>Transaction No: {item.id}</Text>
                <Text style={styles.transactionName}>{item.name}</Text>
                <Text style={styles.transactionDate}>{item.date}</Text>
                <Text style={styles.transactionDate}>{item.type}</Text>
              </View>

              <Text
                style={[
                  styles.transactionAmount,
                  { color: item.amount.startsWith("-") ? "red" : "green" },
                ]}
              >
                {item.amount}
              </Text>
            </View>
     )
 
 }
     useEffect( () => {loadData()} , []);
 
     return (
        <SafeAreaView style={{ flex: 1, height: "100vh" }}>
   {loading && (
     <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
       <ActivityIndicator size="large" />
       <Text>Getting data</Text>
     </View>
   )}
 
   {!loading && !Error && (
     <FlatList
       style={{ flex: 1, height: "100%" }}
       data={Users}
       renderItem={renderUser}
       keyExtractor={(item) => item.id.toString()}
      contentContainerStyle={{ paddingBottom: 60 }}
     />
   )}
 
   {!loading && Error && (
     <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
       <Text>{Error}</Text>
     </View>
   )}
 </SafeAreaView>
 
     )
 
 }
 
 export default Transactions;