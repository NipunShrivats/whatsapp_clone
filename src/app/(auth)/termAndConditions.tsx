import ButtonPrimary from "@/src/components/atoms/ButtonPrimary";
import imagePath from "@/src/constants/imagePath";
import { router } from "expo-router";
import React from "react";
import { Image, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";

const TermAndConditions = () => {
  const onAgree = () => {
    router.push("/(auth)/login");
  };
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.welcome_text}>Welcome to WhatsApp</Text>
        <Image source={imagePath.welcome} style={styles.image_style} />

        <Text style={styles.description}>
          Read our <Text style={styles.link_text}>Privacy Policy.</Text> Tap
          {"Agree and continue"} to accept the
          <Text style={styles.link_text}>Terms of service</Text>
        </Text>
        <ButtonPrimary title={"Agree & Continue"} onPress={onAgree} />
      </View>
      <View style={styles.footer}>
        <Text style={styles.from_text}>From</Text>
        <Text style={styles.facebook_text}>Facebook</Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: verticalScale(70),
    paddingHorizontal: scale(50),
  },
  header: {
    flex: 1,
    // backgroundColor: "red",
    width: "100%",
    alignItems: "center",
    justifyContent: "flex-start",
    gap: 20,
  },
  footer: {
    flex: 1,
    // backgroundColor: "green",
    width: "100%",
    alignItems: "center",
    justifyContent: "flex-end",
  },
  from_text: {
    fontSize: moderateScale(12),
    color: "#867373",
  },
  facebook_text: {
    fontSize: moderateScale(15),
    color: "#0000",
    textTransform: "uppercase",
    fontWeight: "700",
  },
  welcome_text: {
    fontWeight: "bold",
    color: "#0000",
    fontSize: moderateScale(22),
  },
  image_style: {
    width: moderateScale(250),
    height: moderateScale(250),
    borderRadius: moderateScale(250),
  },
  description: {
    textAlign: "center",
    fontSize: 13,
  },
  link_text: {
    color: "#0C42CC",
  },
});

export default TermAndConditions;
