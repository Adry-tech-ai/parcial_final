import HelpImage from "@/components/HelpImage";
import { ThemedView } from "@/components/themed-view";
import TopNav from "@/components/TopNav";
import GeneralData from "@/components/GeneralData";
import { ScrollView, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        
        <TopNav></TopNav>
        <HelpImage></HelpImage>
        <GeneralData></GeneralData>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white"
  },
  safeArea: {
    flex: 1,
    alignItems: "center",
    paddingHorizontal: 24,
    paddingBottom: 24,
  },
});
