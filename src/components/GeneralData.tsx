import { View, Text } from "react-native";
import { Image } from "react-native";
import { StyleSheet } from "react-native";

const GeneralData = () => {
  return (
    <View style={styles.container}>
      <View style={styles.reg}>
        <Image source={require("@/assets/images/ubicacion.svg")} style={styles.icono}/>
        <Text style={styles.texto}>Connaught Place, Delhi, 110001</Text>
      </View>
      <View style={styles.reg}>
        <Image source={require("@/assets/images/reloj.svg")} style={styles.icono}/>
        <Text style={styles.texto}>08-00 to 22-00 ,  All days of week</Text>
      </View>
      <View style={styles.reg}>
        <Image source={require("@/assets/images/phone.svg")} style={styles.icono}/>
        <Text style={styles.texto}>1800-420-8400</Text>
      </View>
    </View>
  );
};

export default GeneralData;

const styles = StyleSheet.create({
    container: {
        gap: 20,
    },
    reg: {
        flexDirection: "row",
        alignItems: "center",
        gap: 14,
    },
    icono: {
        width: 24,
        height: 24,
        justifyContent: "center",
        alignItems: "center"
    },
    texto: {
        fontSize: 20,
        lineHeight: 20,
        fontWeight: "600",
    }
})