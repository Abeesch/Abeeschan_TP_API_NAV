import { useEffect, useState } from "react";
import { FlatList, Image, StyleSheet, Text, View } from "react-native";
import lyceesData from "../../data/lycees-donnees-generales-v1.json";

interface Lycee {
  code_uai: string;
  nom_etablissement: string;
  academie: string;
  adresse_postale: string;
  code_postal: string;
  libelle: string;
}

export default function Creteil() {
  const [lycees, setLycees] = useState<Lycee[]>([]);

  useEffect(() => {
    const data = lyceesData as Lycee[];

    const filtered = data.filter(
      (lycee) => lycee.academie === "Créteil"
    );

    setLycees(filtered);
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
        Liste des lycées de l'académie de Créteil
      </Text>

      <FlatList
        data={lycees}
        keyExtractor={(item) => item.code_uai}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.name}>
              {item.nom_etablissement}
            </Text>
            <Text>
              {item.adresse_postale}
            </Text>
            <Text>
              {item.code_postal} {item.libelle}
            </Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    alignItems: "center", // centre le logo et le titre
  },
  logo: {
    width: 120,
    height: 120,
    marginBottom: 15,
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
    padding: 10,
    marginBottom: 10,
    borderRadius: 8,
    width: "100%", // cartes pleine largeur
  },
  name: {
    fontWeight: "bold",
    marginBottom: 5,
  },
});
