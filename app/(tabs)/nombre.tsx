import { useEffect, useState } from "react";
import { Image, StyleSheet, Text, View } from "react-native";
import lyceesData from "../../data/lycees-donnees-generales-v1.json";

interface Lycee {
  academie: string;
}

interface Counts {
  [key: string]: number;
}

export default function Nombre() {
  const [counts, setCounts] = useState<Counts>({});

  useEffect(() => {
    const data = lyceesData as Lycee[];

    const result = data.reduce((acc: Counts, lycee) => {
      const academie = lycee.academie;

      if (
        academie === "Paris" ||
        academie === "Versailles" ||
        academie === "Créteil"
      ) {
        acc[academie] = (acc[academie] || 0) + 1;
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
         Le nombre de lycées des académies de la région parisienne
      </Text>

      {["Paris", "Versailles", "Créteil"].map((academie) => (
        <View key={academie} style={styles.card}>
          <Text style={styles.academie}>{academie}</Text>
          <Text>{counts[academie] || 0} lycées</Text>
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
  fontSize: 23,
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
  academie: {
    fontWeight: "bold",
    fontSize: 16,
  },
});
