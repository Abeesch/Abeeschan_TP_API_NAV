import { Link } from "expo-router";
import { Button, Image, StyleSheet, View } from "react-native";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Image
        source={require("../../assets/images/logo-lycee.png")}
        style={styles.logo}
        resizeMode="contain"
      />

      <Link href="/creteil" asChild>
        <Button title="Lycées Créteil" />
      </Link>

      <Link href="/prive" asChild>
        <Button title="Lycées privés" />
      </Link>

      <Link href="/types" asChild>
        <Button title="Types de lycées" />
      </Link>

      <Link href="/mails" asChild>
        <Button title="Mails Versailles" />
      </Link>

      <Link href="/nombre" asChild>
        <Button title="Nombre par académie" />
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 15,
    padding: 20,
  },
  logo: {
    width: 150,
    height: 150,
    marginBottom: 10,
  },
});
