import { View, Text, TouchableOpacity } from "react-native";
import { Image } from "react-native";
import { StyleSheet } from "react-native";
import React from "react";

const TopNav = () => {
  return (
    <View style={styles.topNav}>
      <View style={styles.imageContainer}>
        <Image source={require("@/assets/images/back.svg")} style={styles.imagen}/>
      </View>
      <Text style={styles.title}>Contact Us</Text>
    </View>
  );
};

export default TopNav;

const styles = StyleSheet.create({
    topNav: {
        marginTop: 70,
        width: 390,
        height: 104,
        flexDirection: "row",
        borderStyle: "solid",
        borderBottomWidth: 1,
        borderBottomColor: "#F8F7FA",
        justifyContent: "flex-start"
    },
    imageContainer: {
        width: 20,
        height: 20,
        backgroundColor: "#AD6CF5",
        justifyContent: "center",
        alignItems: "center"
    },
    imagen: {
        width: 6.67, 
        height: 11.67,
        color: "white"
    },
    title: {
        marginLeft: 120,
        fontSize: 20,
        lineHeight: 20,
        fontWeight: 800,
    }
})