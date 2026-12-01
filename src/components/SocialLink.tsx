import { View, Text } from "react-native";
import { Image } from "react-native";
import { StyleSheet } from "react-native";

const SocialLink = () => {
  return (
    <View style={styles.container}>
        <Image source={require("@/assets/images/twitter 1.svg")} style={styles.icono}/>
        <Image source={require("@/assets/images/facebook 1.svg")} style={styles.icono}/>
        <Image source={require("@/assets/images/instagram (1) 1.svg")} style={styles.icono}/>
    </View>
  );
};

export default SocialLink;

const styles = StyleSheet.create({
    container: {
      marginTop: 30,
      flexDirection: "row",
      gap: 20,
    },
    icono: {
      width: 32,
      height: 32,
      justifyContent: "center",
      alignItems: "center"
    },
})