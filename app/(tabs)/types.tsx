import { useEffect, useState } from "react";
import { Image, StyleSheet, Text, View } from "react-native";
import lyceesData from "../../data/lycees-donnees-generales-v1.json";

interface Lycee {
  sigle_uai: string;
}

interface Counts {
  [key: string]: number;
}

export default function Types() {
  const [counts, setCounts] = useState<Counts>({});

  useEffect(() => {
    const data = lyceesData as Lycee[];

    const result = data.reduce((acc: Counts, lycee) => {
      const type = lycee.sigle_uai;

      
      if (type === "LP PR" || type === "LPO" || type === "LGT") {
        acc[type] = (acc[type] || 0) + 1;
      }

      return acc;
    }, {});

    setCounts(result);
  }, []);

  return (
    <View style={styles.container}>
      {}
      <Image
        source={require("../../assets/images/logo-lycee.png")}
        style={styles.logo}
        resizeMode="contain"
      />

      <Text style={styles.title}>
        Nombre de chaque type de lycées
      </Text>

      {Object.entries(counts).map(([type, number]) => (
        <View key={type} style={styles.card}>
          <Text style={styles.type}>{type}</Text>
          <Text>{number} lycées</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    alignItems: "center", 
  },
  logo: {
    width: 120,
    height: 120,
    marginBottom: 20,
  },
  title: {
  fontSize: 28,
  fontWeight: "bold",
  marginBottom: 25,
  textAlign: "center",
  color: "#FFF", 
},
  card: {
    backgroundColor: "#f2f2f2",
    padding: 15,
    marginBottom: 10,
    borderRadius: 8,
    width: "100%", 
  },
  type: {
    fontWeight: "bold",
    fontSize: 16,
  },
});
