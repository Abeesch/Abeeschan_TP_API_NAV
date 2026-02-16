import { useEffect, useState } from "react";
import { Image, ScrollView, StyleSheet, Text, View } from "react-native";
import lyceesData from "../../data/lycees-donnees-generales-v1.json";

interface Lycee {
  sigle_uai: string;
  academie: string;
  mail: string;
}

export default function Mails() {
  const [mails, setMails] = useState<string[]>([]);

  useEffect(() => {
    const data = lyceesData as Lycee[];

    const result = data
      .filter(
        (lycee) =>
          lycee.academie === "Versailles" && lycee.mail
      )
      .map((lycee) => lycee.mail);

    setMails(result);
  }, []);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Logo en haut */}
      <Image
        source={require("../../assets/images/logo-lycee.png")}
        style={styles.logo}
        resizeMode="contain"
      />

      <Text style={styles.title}>
        Mails des lycées de l'académie de Versailles
      </Text>

      <Text style={styles.count}>
        {mails.length} lycées avec email
      </Text>

      {mails.map((mail, index) => (
        <View key={index} style={styles.card}>
          <Text>{mail}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    alignItems: "center", 
  },
  logo: {
    width: 120,
    height: 120,
   
  },
 title: {
  fontSize: 28,
  fontWeight: "bold",
  marginBottom: 25,
  textAlign: "center",
  color: "#FFF", 
},
  count: {
    fontSize: 16,
    marginBottom: 2,
    textAlign: "center",
  },
  card: {
    backgroundColor: "#f2f2f2",
    padding: 10,
    marginBottom: 8,
    borderRadius: 8,
    width: "100%", 
  },
});
