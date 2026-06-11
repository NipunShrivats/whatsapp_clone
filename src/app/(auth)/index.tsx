import imagePath from "@/src/constants/imagePath";
import { router } from "expo-router";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, Image, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { moderateScale, verticalScale } from "react-native-size-matters";

const AuthPage = () => {
  const [isLoading, setIsLoading] = useState(false);

  const navigate_to_welcome = () => {
    router.push("/(auth)/termAndConditions");
  };

  let loading_timeout = () => {
    setIsLoading(true);
    setTimeout(navigate_to_welcome, 2000);
  };

  useEffect(() => {
    const timeout = setTimeout(loading_timeout, 1000);
    return () => clearTimeout(timeout);
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}></View>
      <View style={styles.body}>
        <Image
          source={imagePath.main_logo}
          style={styles.logo_style}
          resizeMode="contain"
        />
        <Text style={styles.whatsapp_text}>WhatsApp</Text>
      </View>
      <View style={styles.footer}>
        {isLoading ? (
          <>
            <ActivityIndicator size={moderateScale(48)} color={"#25D366"} />
            <Text style={styles.loading_text}>Loading...</Text>
          </>
        ) : (
          <>
            <Text style={styles.from_text}>From</Text>
            <Text style={styles.facebook_text}>Facebook</Text>
          </>
        )}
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
    paddingVertical: verticalScale(50),
  },
  header: {},
  body: {
    // borderWidth: 2,
    // borderColor: "red",
    // borderStyle: "solid",
    display: "flex",
    alignItems: "center",
  },
  footer: {
    // backgroundColor: "red",
    display: "flex",
    alignItems: "center",
    justifyContent: "flex-end",
    height: verticalScale(60),
  },
  from_text: {
    fontSize: moderateScale(12),
    color: "#867373",
  },
  facebook_text: {
    fontSize: moderateScale(15),
    color: "#00000",
  },
  logo_style: {
    width: moderateScale(80),
    height: moderateScale(80),
  },
  whatsapp_text: {
    fontSize: moderateScale(35),
    color: "#00000",
    fontWeight: "bold",
  },
  loading_text: {
    fontSize: moderateScale(14),
    color: "#25D366",
    fontWeight: "bold",
  },
});

export default AuthPage;
